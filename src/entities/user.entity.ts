import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity({
    name: 'users',
})
export class UserEntity {
    @PrimaryColumn({ type: 'integer', unique: true, nullable: false })
    id: number;

    @Column({ type: 'integer', default: 0 })
    balance: number;
}
