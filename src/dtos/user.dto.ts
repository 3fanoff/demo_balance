import { IsDecimal } from '../decorators/is-decimal.decorator';
import { IsNumber } from 'class-validator';

export class UserDto {
    @IsNumber()
    id: number;

    @IsDecimal(10, 2)
    balance: number;
}
