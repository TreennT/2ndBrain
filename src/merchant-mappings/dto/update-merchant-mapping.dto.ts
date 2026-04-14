import { PartialType } from '@nestjs/mapped-types';
import { CreateMerchantMappingDto } from './create-merchant-mapping.dto';

export class UpdateMerchantMappingDto extends PartialType(CreateMerchantMappingDto) {}
