import { Injectable } from '@nestjs/common';
import { CreateMerchantMappingDto } from './dto/create-merchant-mapping.dto';
import { UpdateMerchantMappingDto } from './dto/update-merchant-mapping.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MerchantMappingsService {
  constructor(private prisma: PrismaService) {}

  create(createMerchantMappingDto: CreateMerchantMappingDto) {
    return this.prisma.merchantMapping.create({
      data: createMerchantMappingDto,
    });
  }

  findAll() {
    return this.prisma.merchantMapping.findMany({
      include: { default_category: true },
    });
  }

  findOne(id: number) {
    return this.prisma.merchantMapping.findUnique({
      where: { id },
      include: { default_category: true },
    });
  }

  update(id: number, updateMerchantMappingDto: UpdateMerchantMappingDto) {
    return this.prisma.merchantMapping.update({
      where: { id },
      data: updateMerchantMappingDto,
    });
  }

  remove(id: number) {
    return this.prisma.merchantMapping.delete({
      where: { id },
    });
  }
}
