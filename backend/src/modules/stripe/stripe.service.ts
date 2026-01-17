import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import Stripe from 'stripe';
import { Subscription, SubscriptionPlan, SubscriptionStatus } from '../../database/entities/subscription.entity';
import { Payment, PaymentStatus } from '../../database/entities/payment.entity';
import { User } from '../../database/entities/user.entity';

@Injectable()
export class StripeService {
    private stripe: Stripe;
    private readonly logger = new Logger(StripeService.name);

    constructor(
        @InjectRepository(Subscription)
        private subscriptionRepository: Repository<Subscription>,
        @InjectRepository(Payment)
        private paymentRepository: Repository<Payment>,
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) {
        this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
            apiVersion: '2024-12-18.acacia' as any,
        });
    }

    async createCheckoutSession(plan: string, userId: string, email: string) {
        try {
            const planPrices: Record<string, { amount: number; name: string }> = {
                starter: { amount: 1900, name: 'Starter Plan' },
                professional: { amount: 4900, name: 'Professional Plan' },
                enterprise: { amount: 9900, name: 'Enterprise Plan' },
            };

            const selectedPlan = planPrices[plan.toLowerCase()];
            if (!selectedPlan) {
                throw new BadRequestException('Invalid plan selected');
            }

            const session = await this.stripe.checkout.sessions.create({
                payment_method_types: ['card'],
                line_items: [
                    {
                        price_data: {
                            currency: 'usd',
                            product_data: {
                                name: selectedPlan.name,
                                description: `MartCRM ${selectedPlan.name}`,
                            },
                            unit_amount: selectedPlan.amount,
                            recurring: {
                                interval: 'month',
                            },
                        },
                        quantity: 1,
                    },
                ],
                mode: 'subscription',
                success_url: `${process.env.FRONTEND_URL}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
                cancel_url: `${process.env.FRONTEND_URL}/billing/cancel`,
                client_reference_id: userId,
                customer_email: email,
                metadata: {
                    plan: plan.toLowerCase(),
                    userId: userId,
                },
            });

            return { sessionId: session.id, url: session.url };
        } catch (error: any) {
            this.logger.error(`Failed to create checkout session: ${error.message}`, error.stack);
            throw error;
        }
    }

    async handleWebhook(signature: string, rawBody: Buffer) {
        const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
        let event: Stripe.Event;

        try {
            event = this.stripe.webhooks.constructEvent(rawBody, signature, webhookSecret || '');
        } catch (err: any) {
            this.logger.error(`Webhook signature verification failed: ${err.message}`);
            throw new BadRequestException(`Webhook signature verification failed: ${err.message}`);
        }

        try {
            switch (event.type) {
                case 'checkout.session.completed':
                    await this.handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session);
                    break;
                case 'customer.subscription.updated':
                    await this.handleSubscriptionUpdated(event.data.object as Stripe.Subscription);
                    break;
                case 'customer.subscription.deleted':
                    await this.handleSubscriptionDeleted(event.data.object as Stripe.Subscription);
                    break;
                case 'invoice.payment_succeeded':
                    await this.handlePaymentSucceeded(event.data.object as Stripe.Invoice);
                    break;
                case 'invoice.payment_failed':
                    await this.handlePaymentFailed(event.data.object as Stripe.Invoice);
                    break;
                default:
                    this.logger.log(`Unhandled event type: ${event.type}`);
            }
        } catch (error: any) {
            this.logger.error(`Error handling webhook event ${event.type}: ${error.message}`);
        }

        return { received: true };
    }

    private async handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
        const userId = session.metadata?.userId || session.client_reference_id;
        if (!userId) {
            this.logger.warn('No userId found in session metadata');
            return;
        }
        const plan = (session.metadata?.plan as SubscriptionPlan) || SubscriptionPlan.STARTER;

        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            this.logger.error(`User ${userId} not found for checkout session`);
            return;
        }

        const stripeSubscription = await this.stripe.subscriptions.retrieve(
            session.subscription as string,
        ) as any;

        let subscription = await this.subscriptionRepository.findOne({
            where: { userId },
        });

        const subscriptionData = {
            userId,
            stripeSubscriptionId: stripeSubscription.id,
            stripeCustomerId: stripeSubscription.customer as string,
            plan,
            status: SubscriptionStatus.ACTIVE,
            amount: (stripeSubscription.items.data[0].price.unit_amount || 0) / 100,
            currency: stripeSubscription.currency,
            currentPeriodStart: new Date(stripeSubscription.current_period_start * 1000),
            currentPeriodEnd: new Date(stripeSubscription.current_period_end * 1000),
            cancelAtPeriodEnd: stripeSubscription.cancel_at_period_end,
        };

        if (subscription) {
            Object.assign(subscription, subscriptionData);
        } else {
            subscription = this.subscriptionRepository.create(subscriptionData);
        }

        await this.subscriptionRepository.save(subscription);
    }

    private async handleSubscriptionUpdated(stripeSubscription: Stripe.Subscription) {
        const sub = stripeSubscription as any;
        const subscription = await this.subscriptionRepository.findOne({
            where: { stripeSubscriptionId: sub.id },
        });

        if (subscription) {
            subscription.status = sub.status as SubscriptionStatus;
            subscription.currentPeriodStart = new Date(sub.current_period_start * 1000);
            subscription.currentPeriodEnd = new Date(sub.current_period_end * 1000);
            subscription.cancelAtPeriodEnd = sub.cancel_at_period_end;
            await this.subscriptionRepository.save(subscription);
        }
    }

    private async handleSubscriptionDeleted(stripeSubscription: Stripe.Subscription) {
        const subscription = await this.subscriptionRepository.findOne({
            where: { stripeSubscriptionId: stripeSubscription.id },
        });

        if (subscription) {
            subscription.status = SubscriptionStatus.CANCELED;
            await this.subscriptionRepository.save(subscription);
        }
    }

    private async handlePaymentSucceeded(invoice: Stripe.Invoice) {
        const inv = invoice as any;
        const subscription = await this.subscriptionRepository.findOne({
            where: { stripeSubscriptionId: inv.subscription as string },
        });

        if (subscription) {
            const payment = this.paymentRepository.create({
                userId: subscription.userId,
                stripePaymentIntentId: (typeof inv.payment_intent === 'string' ? inv.payment_intent : inv.payment_intent?.id) || '',
                amount: inv.amount_paid / 100,
                currency: inv.currency,
                status: PaymentStatus.SUCCEEDED,
                description: `Payment for ${subscription.plan} plan`,
            });
            await this.paymentRepository.save(payment);
        }
    }

    private async handlePaymentFailed(invoice: Stripe.Invoice) {
        const inv = invoice as any;
        const subscription = await this.subscriptionRepository.findOne({
            where: { stripeSubscriptionId: inv.subscription as string },
        });

        if (subscription) {
            subscription.status = SubscriptionStatus.PAST_DUE;
            await this.subscriptionRepository.save(subscription);

            const payment = this.paymentRepository.create({
                userId: subscription.userId,
                stripePaymentIntentId: (typeof inv.payment_intent === 'string' ? inv.payment_intent : inv.payment_intent?.id) || '',
                amount: inv.amount_due / 100,
                currency: inv.currency,
                status: PaymentStatus.FAILED,
                description: `Failed payment for ${subscription.plan} plan`,
            });
            await this.paymentRepository.save(payment);
        }
    }
}
