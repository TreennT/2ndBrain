import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AccountsModule } from './accounts/accounts.module';
import { CategoriesModule } from './categories/categories.module';
import { MerchantMappingsModule } from './merchant-mappings/merchant-mappings.module';
import { TransactionsModule } from './transactions/transactions.module';
import { ScheduledTransactionsModule } from './scheduled-transactions/scheduled-transactions.module';
import { AccountHistoryModule } from './account-history/account-history.module';
import { ScheduleModule } from '@nestjs/schedule';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    PrismaModule,
    AccountsModule,
    CategoriesModule,
    MerchantMappingsModule,
    TransactionsModule,
    ScheduledTransactionsModule,
    AccountHistoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
