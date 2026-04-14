import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { MerchantMappingsService } from './merchant-mappings.service';
import { CreateMerchantMappingDto } from './dto/create-merchant-mapping.dto';
import { UpdateMerchantMappingDto } from './dto/update-merchant-mapping.dto';

@Controller('merchant-mappings')
export class MerchantMappingsController {
  constructor(private readonly merchantMappingsService: MerchantMappingsService) {}

  @Post()
  create(@Body() createMerchantMappingDto: CreateMerchantMappingDto) {
    return this.merchantMappingsService.create(createMerchantMappingDto);
  }

  @Get()
  findAll() {
    return this.merchantMappingsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.merchantMappingsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateMerchantMappingDto: UpdateMerchantMappingDto) {
    return this.merchantMappingsService.update(id, updateMerchantMappingDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.merchantMappingsService.remove(id);
  }
}
