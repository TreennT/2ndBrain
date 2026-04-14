import { Injectable } from '@nestjs/common';
import { CreateAccountHistoryDto } from './dto/create-account-history.dto';
import { UpdateAccountHistoryDto } from './dto/update-account-history.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AccountHistoryService {
  constructor(private prisma: PrismaService) {}

  create(createAccountHistoryDto: CreateAccountHistoryDto) {
    return this.prisma.accountHistory.create({
      data: createAccountHistoryDto,
    });
  }

  findAll() {
    return this.prisma.accountHistory.findMany({
      include: { account: true },
    });
  }

  findOne(id: number) {
    return this.prisma.accountHistory.findUnique({
      where: { id },
      include: { account: true },
    });
  }

  update(id: number, updateAccountHistoryDto: UpdateAccountHistoryDto) {
    return this.prisma.accountHistory.update({
      where: { id },
      data: updateAccountHistoryDto,
    });
  }

  remove(id: number) {
    return this.prisma.accountHistory.delete({
      where: { id },
    });
  }
}
