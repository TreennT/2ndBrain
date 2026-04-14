import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  async onModuleInit() {
    // In Prisma 7, construction is handled via prisma.config.ts or env vars
    // No need to pass it here if we want to rely on the generated client behavior
    // But constructors must match if we override
    await this.$connect();
  }
}
