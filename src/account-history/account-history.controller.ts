import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { AccountHistoryService } from './account-history.service';
import { CreateAccountHistoryDto } from './dto/create-account-history.dto';
import { UpdateAccountHistoryDto } from './dto/update-account-history.dto';

@Controller('account-history')
export class AccountHistoryController {
  constructor(private readonly accountHistoryService: AccountHistoryService) {}

  @Post()
  create(@Body() createAccountHistoryDto: CreateAccountHistoryDto) {
    return this.accountHistoryService.create(createAccountHistoryDto);
  }

  @Get()
  findAll() {
    return this.accountHistoryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.accountHistoryService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateAccountHistoryDto: UpdateAccountHistoryDto) {
    return this.accountHistoryService.update(id, updateAccountHistoryDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.accountHistoryService.remove(id);
  }
}
