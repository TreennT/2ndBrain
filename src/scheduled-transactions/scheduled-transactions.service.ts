import { Injectable, Logger } from '@nestjs/common';
import { CreateScheduledTransactionDto } from './dto/create-scheduled-transaction.dto';
import { UpdateScheduledTransactionDto } from './dto/update-scheduled-transaction.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Cron, CronExpression } from '@nestjs/schedule';
import { TransactionsService } from '../transactions/transactions.service';

@Injectable()
export class ScheduledTransactionsService {
  private readonly logger = new Logger(ScheduledTransactionsService.name);

  constructor(
    private prisma: PrismaService,
    private transactionsService: TransactionsService,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async handleCron() {
    this.logger.debug('Running Scheduled Transactions Cron Job');
    const today = new Date();
    const dayOfMonth = today.getDate();

    const scheduledTransactions = await this.prisma.scheduledTransaction.findMany({
      where: {
        day_of_month: dayOfMonth,
      },
    });

    for (const scheduled of scheduledTransactions) {
      this.logger.log(`Triggering scheduled transaction: ${scheduled.name}`);
      await this.transactionsService.create({
        account_id: scheduled.account_id,
        category_id: scheduled.category_id,
        amount: scheduled.amount,
        date: today.toISOString(),
        raw_description: `Scheduled: ${scheduled.name}`,
        clean_description: scheduled.name,
        is_pending: false,
      });
    }
  }

  create(createScheduledTransactionDto: CreateScheduledTransactionDto) {
    return this.prisma.scheduledTransaction.create({
      data: createScheduledTransactionDto,
    });
  }

  findAll() {
    return this.prisma.scheduledTransaction.findMany({
      include: { account: true, category: true },
    });
  }

  findOne(id: number) {
    return this.prisma.scheduledTransaction.findUnique({
      where: { id },
      include: { account: true, category: true },
    });
  }

  update(id: number, updateScheduledTransactionDto: UpdateScheduledTransactionDto) {
    return this.prisma.scheduledTransaction.update({
      where: { id },
      data: updateScheduledTransactionDto,
    });
  }

  remove(id: number) {
    return this.prisma.scheduledTransaction.delete({
      where: { id },
    });
  }
}
