import { BadRequestException, Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { UserTransactionService } from './user-transaction.service';
import { BalanceStateDto } from './dtos/balance.state.dto';
import { actionType } from "./enums";

@Controller()
export class AppController {
    constructor(private readonly userTransactionService: UserTransactionService) {}

    @Post('transaction/run')
    runTransaction(@Body() transactionData: BalanceStateDto) {
        console.log(transactionData);
        switch (transactionData.action) {
            case actionType.REFILL:
                return this.userTransactionService.refillTransaction(transactionData.user_id, transactionData.amount);
            case actionType.PURCHASE:
                return this.userTransactionService.purchaseTransaction(transactionData.user_id, transactionData.amount);
            case actionType.CANCELLATION:
                return this.userTransactionService.cancellationTransaction(transactionData.user_id);
            default:
                throw new BadRequestException(`invalid "action" parameter`);
        }
    }

    @Get('user/:id')
    getUser(@Param('id', ParseIntPipe) userId: number) {
        return this.userTransactionService.getUserById(userId);
    }
}
