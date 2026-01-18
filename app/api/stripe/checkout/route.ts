import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripeKey = process.env.STRIPE_SECRET_KEY;

if (!stripeKey) {
  console.error('STRIPE_SECRET_KEY is not defined in environment variables');
}

const stripe = new Stripe(stripeKey || '');

// Plan configurations with pricing
const planConfigs: Record<string, { name: string; amount: number; description: string }> = {
  starter: {
    name: 'Starter Plan',
    amount: 2900,
    description: 'Perfect for small teams getting started',
  },
  professional: {
    name: 'Professional Plan',
    amount: 7900,
    description: 'For growing sales teams',
  },
  enterprise: {
    name: 'Enterprise Plan',
    amount: 19900,
    description: 'For large organizations',
  },
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { plan } = body;

    // Determine which plan to use
    let planKey = plan?.toLowerCase() || 'professional';
    let planConfig = planConfigs[planKey];

    if (!planConfig) {
      planKey = 'professional';
      planConfig = planConfigs[planKey];
    }

    // Get origin for redirect URLs
    const origin = request.headers.get('origin') || 'http://localhost:3000';

    // Create Stripe checkout session with inline pricing
    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: planConfig.name,
                description: planConfig.description,
              },
              unit_amount: planConfig.amount,
              recurring: {
                interval: 'month',
                interval_count: 1,
              },
            },
            quantity: 1,
          },
        ],
        mode: 'subscription',
        success_url: `${origin}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/billing/cancel`,
        metadata: {
          plan: planKey,
        },
      });

      return NextResponse.json({
        sessionId: session.id,
        url: session.url,
      });
    } catch (stripeError: any) {
      console.error('Stripe Subscription Error:', stripeError.message);
      console.error('Error Code:', stripeError.code);

      // Fallback to payment mode
      const fallbackSession = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: planConfig.name,
                description: planConfig.description,
              },
              unit_amount: planConfig.amount,
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${origin}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/billing/cancel`,
        metadata: {
          plan: planKey,
        },
      });

      return NextResponse.json({
        sessionId: fallbackSession.id,
        url: fallbackSession.url,
      });
    }
  } catch (error: any) {
    console.error('Checkout Error:', error.message);
    return NextResponse.json(
      {
        error: error.message || 'Failed to create checkout session',
        details: process.env.NODE_ENV === 'development' ? error.toString() : undefined,
      },
      { status: 500 }
    );
  }
}
