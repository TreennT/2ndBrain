import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TransactionsService {
  constructor(private prisma: PrismaService) {}

  async create(createTransactionDto: CreateTransactionDto) {
    const { account_id, category_id, ...data } = createTransactionDto;

    let cleanDescription = createTransactionDto.clean_description;
    let finalCategoryId = category_id;

    // Merchant Mapping Logic
    const mappings = await this.prisma.merchantMapping.findMany();
    let bestMatch: any = null;

    for (const mapping of mappings) {
      if (createTransactionDto.raw_description.toUpperCase().includes(mapping.search_pattern.toUpperCase())) {
        if (!bestMatch || mapping.search_pattern.length > bestMatch.search_pattern.length) {
          bestMatch = mapping;
        }
      }
    }

    if (bestMatch) {
      cleanDescription = bestMatch.display_name;
      finalCategoryId = bestMatch.default_category_id;
    }

    return await this.prisma.$transaction(async (tx) => {
      const transaction = await tx.transaction.create({
        data: {
          ...data,
          clean_description: cleanDescription,
          account: { connect: { id: account_id } },
          ...(finalCategoryId && { category: { connect: { id: finalCategoryId } } }),
        },
      });

      // Update account balance
      await tx.account.update({
        where: { id: account_id },
        data: {
          current_balance: {
            increment: transaction.amount,
          },
          last_update: new Date(),
        },
      });

      return transaction;
    });
  }

  findAll() {
    return this.prisma.transaction.findMany({
      include: { account: true, category: true },
    });
  }

  findOne(id: number) {
    return this.prisma.transaction.findUnique({
      where: { id },
      include: { account: true, category: true },
    });
  }

  async update(id: number, updateTransactionDto: UpdateTransactionDto) {
    return await this.prisma.$transaction(async (tx) => {
      const oldTransaction = await tx.transaction.findUnique({
        where: { id },
      });

      if (!oldTransaction) {
        throw new NotFoundException(`Transaction with ID ${id} not found`);
      }

      const updatedTransaction = await tx.transaction.update({
        where: { id },
        data: updateTransactionDto,
      });

      // If amount or account changed, we need to adjust balances
      if (
        (updateTransactionDto.amount !== undefined && updateTransactionDto.amount !== oldTransaction.amount) ||
        (updateTransactionDto.account_id !== undefined && updateTransactionDto.account_id !== oldTransaction.account_id)
      ) {
        // Revert old amount from old account
        await tx.account.update({
          where: { id: oldTransaction.account_id },
          data: {
            current_balance: {
              decrement: oldTransaction.amount,
            },
          },
        });

        // Add new amount to new (or same) account
        await tx.account.update({
          where: { id: updatedTransaction.account_id },
          data: {
            current_balance: {
              increment: updatedTransaction.amount,
            },
            last_update: new Date(),
          },
        });
      }

      return updatedTransaction;
    });
  }

  async remove(id: number) {
    return await this.prisma.$transaction(async (tx) => {
      const transaction = await tx.transaction.findUnique({
        where: { id },
      });

      if (!transaction) {
        throw new NotFoundException(`Transaction with ID ${id} not found`);
      }

      // Revert amount from account
      await tx.account.update({
        where: { id: transaction.account_id },
        data: {
          current_balance: {
            decrement: transaction.amount,
          },
          last_update: new Date(),
        },
      });

      return await tx.transaction.delete({
        where: { id },
      });
    });
  }
}
