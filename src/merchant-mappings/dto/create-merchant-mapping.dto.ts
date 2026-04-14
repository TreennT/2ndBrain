import { IsString, IsNotEmpty, IsInt } from 'class-validator';

export class CreateMerchantMappingDto {
  @IsString()
  @IsNotEmpty()
  search_pattern: string;

  @IsString()
  @IsNotEmpty()
  display_name: string;

  @IsInt()
  @IsNotEmpty()
  default_category_id: number;
}
