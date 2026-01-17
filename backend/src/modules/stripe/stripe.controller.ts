import { Controller, Post, Body, UseGuards, Request, Headers, Req } from '@nestjs/common';
import { IsString } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { StripeService } from './stripe.service';
import * as express from 'express';

class CreateCheckoutSessionDto {
    @IsString()
    plan: string;
}

interface RawBodyRequest extends express.Request {
    rawBody?: Buffer;
}

@Controller('stripe')
export class StripeController {
    constructor(private stripeService: StripeService) { }

    @UseGuards(JwtAuthGuard)
    @Post('create-checkout-session')
    async createCheckoutSession(
        @Body() dto: CreateCheckoutSessionDto,
        @Request() req: any,
    ) {
        return this.stripeService.createCheckoutSession(
            dto.plan,
            req.user.userId,
            req.user.email,
        );
    }

    @Post('webhook')
    async handleWebhook(
        @Headers('stripe-signature') signature: string,
        @Req() request: RawBodyRequest,
    ) {
        if (!request.rawBody) {
            throw new Error('Raw body is required');
        }
        return this.stripeService.handleWebhook(signature, request.rawBody);
    }
}

