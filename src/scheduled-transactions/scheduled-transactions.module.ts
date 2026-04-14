import { Module } from '@nestjs/common';
import { ScheduledTransactionsService } from './scheduled-transactions.service';
import { ScheduledTransactionsController } from './scheduled-transactions.controller';
import { TransactionsModule } from '../transactions/transactions.module';

@Module({
  imports: [TransactionsModule],
  controllers: [ScheduledTransactionsController],
  providers: [ScheduledTransactionsService],
})
export class ScheduledTransactionsModule {}
