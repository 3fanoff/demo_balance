import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { UserEntity } from './user.entity';
import { actionType } from "../enums";

@Entity({
    name: 'balance_state',
})
export class BalanceStateEntity {
    @PrimaryGeneratedColumn('uuid')
    uid: string;

    @ManyToOne(() => UserEntity)
    @JoinColumn({ name: 'user_id' })
    user: UserEntity;

    @Column({ type: 'integer' })
    action: actionType;

    @Column({ type: 'integer' })
    amount: number;

    @UpdateDateColumn({ type: 'integer' })
    ts: Date;
}
