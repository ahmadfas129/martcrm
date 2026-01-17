import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BillingService } from './billing.service';
import { BillingController } from './billing.controller';
import { AuthModule } from '../auth/auth.module';
import { Subscription } from '../../database/entities/subscription.entity';
import { Payment } from '../../database/entities/payment.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([Subscription, Payment]),
        AuthModule,
    ],
    controllers: [BillingController],
    providers: [BillingService],
})
export class BillingModule { }
