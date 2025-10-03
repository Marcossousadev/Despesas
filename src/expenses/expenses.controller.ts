import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ExpensesService } from './expenses.service';
@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}
  @Get('find-all')
  findAll() {
    return this.expensesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.expensesService.findOne(Number(id));
  }

  @Post('create')
  create(@Body() body: { name: string; value_expense: number }) {
    return this.expensesService.create(body.name, body.value_expense);
  }

  @Patch('update/:id')
  update(
    @Param('id') id: number,
    @Body() body: { name: string; value_expense: number },
  ) {
    return this.expensesService.update(id, body.name, body.value_expense);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.expensesService.remove(Number(id));
  }
}
