import { Module } from '@nestjs/common';
import { MerchantMappingsService } from './merchant-mappings.service';
import { MerchantMappingsController } from './merchant-mappings.controller';

@Module({
  controllers: [MerchantMappingsController],
  providers: [MerchantMappingsService],
})
export class MerchantMappingsModule {}
