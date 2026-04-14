import { Module } from '@nestjs/common';
import { AccountHistoryService } from './account-history.service';
import { AccountHistoryController } from './account-history.controller';

@Module({
  controllers: [AccountHistoryController],
  providers: [AccountHistoryService],
})
export class AccountHistoryModule {}
