import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BillingService } from './billing.service';

@Controller('billing')
export class BillingController {
    constructor(private billingService: BillingService) { }

    @UseGuards(JwtAuthGuard)
    @Get('subscription')
    async getCurrentSubscription(@Request() req: any) {
        return this.billingService.getCurrentSubscription(req.user.userId);
    }

    @UseGuards(JwtAuthGuard)
    @Get('payments')
    async getPaymentHistory(@Request() req: any) {
        return this.billingService.getPaymentHistory(req.user.userId);
    }

    @UseGuards(JwtAuthGuard)
    @Get('subscriptions')
    async getAllSubscriptions(@Request() req: any) {
        return this.billingService.getAllSubscriptions(req.user.userId);
    }
}
