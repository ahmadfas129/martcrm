import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subscription } from '../../database/entities/subscription.entity';
import { Payment } from '../../database/entities/payment.entity';

@Injectable()
export class BillingService {
    constructor(
        @InjectRepository(Subscription)
        private subscriptionRepository: Repository<Subscription>,
        @InjectRepository(Payment)
        private paymentRepository: Repository<Payment>,
    ) { }

    async getCurrentSubscription(userId: string): Promise<Subscription | null> {
        return this.subscriptionRepository.findOne({
            where: { userId },
            order: { createdAt: 'DESC' },
        });
    }

    async getPaymentHistory(userId: string): Promise<Payment[]> {
        return this.paymentRepository.find({
            where: { userId },
            order: { createdAt: 'DESC' },
        });
    }

    async getAllSubscriptions(userId: string): Promise<Subscription[]> {
        return this.subscriptionRepository.find({
            where: { userId },
            order: { createdAt: 'DESC' },
        });
    }
}
