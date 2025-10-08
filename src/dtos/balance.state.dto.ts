import { IsNumber } from 'class-validator';
import { IsDecimal } from '../decorators/is-decimal.decorator';
import { actionType } from "../enums";

export class BalanceStateDto {
    @IsNumber()
    action: actionType;

    @IsNumber()
    @IsDecimal(10, 2)
    amount: number;

    @IsNumber()
    user_id: number;
}
