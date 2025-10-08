import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { UserTransactionService } from './user-transaction.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { entities } from './entities';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'sqlite',
            database: ':memory:',
            synchronize: true,
            logging: false,
            entities: entities,
        }),
        TypeOrmModule.forFeature(entities),
    ],
    controllers: [AppController],
    providers: [UserTransactionService],
})
export class AppModule {}
