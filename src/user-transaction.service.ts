import { Injectable, InternalServerErrorException, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { Repository } from 'typeorm';
import { BalanceStateEntity } from './entities/balance.state.entity';
import { BalanceStateDto } from './dtos/balance.state.dto';
import { plainToInstance } from 'class-transformer';
import { actionType } from "./enums";

export class InvalidBalanceException extends InternalServerErrorException {}

@Injectable()
export class UserTransactionService implements OnModuleInit {
    constructor(
        @InjectRepository(UserEntity) private readonly userRepository: Repository<UserEntity>,
        @InjectRepository(BalanceStateEntity) private readonly balanceStateRepository: Repository<BalanceStateEntity>,
    ) {}

    /**
     * создание первого юзера при инициализации (демо)
     */
    async onModuleInit() {
        if (!(await this.userRepository.count())) {
            const firstUser = {
                id: 1,
                balance: 1200,
            };

            await this.userRepository.save(firstUser);
        }
    }

    async getUserById(id: number) {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) {
            throw new NotFoundException(`user with id ${id} not found`);
        }
        return user;
    }

    private async updateUserBalance(userId: number, balance: number) {
        await this.userRepository.update(userId, { balance });
    }

    private async createBalanceState(userId: number, amount: number, action: actionType) {
        const balanceStateDto = plainToInstance(BalanceStateDto, { amount, action, userId });
        const balanceStateEntity = this.balanceStateRepository.create(balanceStateDto);
        return this.balanceStateRepository.save(balanceStateEntity);
    }

    private async executeTransaction(userId: number, balanceCalculator: (currentBalance: number) => number, action: actionType, amount?: number) {
        const user = await this.getUserById(userId);
        const newBalance = balanceCalculator(user.balance);

        if (action !== actionType.CANCELLATION && newBalance < 0) {
            throw new InvalidBalanceException(`Formation of a negative balance`);
        }

        await this.updateUserBalance(userId, newBalance);
        return this.createBalanceState(userId, amount ?? user.balance, action);
    }

    async refillTransaction(userId: number, amount: number) {
        return this.executeTransaction(userId, (balance) => balance + amount, actionType.REFILL, amount);
    }

    async purchaseTransaction(userId: number, amount: number) {
        return this.executeTransaction(userId, (balance) => balance - amount, actionType.PURCHASE, amount);
    }

    async cancellationTransaction(userId: number) {
        return this.executeTransaction(userId, () => 0, actionType.CANCELLATION);
    }
}
