import { IsString, IsNotEmpty, IsNumber, IsInt, IsDateString, IsOptional, IsBoolean } from 'class-validator';

export class CreateTransactionDto {
  @IsInt()
  @IsNotEmpty()
  account_id: number;

  @IsInt()
  @IsOptional()
  category_id?: number;

  @IsDateString()
  @IsNotEmpty()
  date: string;

  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @IsString()
  @IsNotEmpty()
  raw_description: string;

  @IsString()
  @IsOptional()
  clean_description?: string;

  @IsBoolean()
  @IsOptional()
  is_pending?: boolean;
}
