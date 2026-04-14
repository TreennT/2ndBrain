import { IsString, IsNotEmpty, IsNumber, IsInt } from 'class-validator';

export class CreateScheduledTransactionDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @IsInt()
  @IsNotEmpty()
  account_id: number;

  @IsInt()
  @IsNotEmpty()
  category_id: number;

  @IsInt()
  @IsNotEmpty()
  day_of_month: number;

  @IsString()
  @IsNotEmpty()
  frequency: string;
}
