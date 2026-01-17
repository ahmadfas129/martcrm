import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { StripeModule } from './modules/stripe/stripe.module';
import { BillingModule } from './modules/billing/billing.module';
import { User } from './database/entities/user.entity';
import { Subscription } from './database/entities/subscription.entity';
import { Payment } from './database/entities/payment.entity';
import { Contact } from './database/entities/contact.entity';
import { Deal } from './database/entities/deal.entity';
import { Event } from './database/entities/event.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: process.env.DATABASE_PATH || './database/martcrm.db',
      entities: [User, Subscription, Payment, Contact, Deal, Event],
      synchronize: true, // Set to false in production
      logging: false,
    }),
    AuthModule,
    UsersModule,
    StripeModule,
    BillingModule,
  ],
})
export class AppModule { }
