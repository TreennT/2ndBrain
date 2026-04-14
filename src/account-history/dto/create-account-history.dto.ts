import { IsNumber, IsInt, IsDateString, IsNotEmpty } from 'class-validator';

export class CreateAccountHistoryDto {
  @IsInt()
  @IsNotEmpty()
  account_id: number;

  @IsDateString()
  @IsNotEmpty()
  date: string;

  @IsNumber()
  @IsNotEmpty()
  balance: number;
}
