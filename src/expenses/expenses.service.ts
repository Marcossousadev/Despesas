import {
  HttpCode,
  HttpStatus,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Expense } from './expense.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private readonly expenseRepository: Repository<Expense>,
  ) {}
  async findAll() {
    try {
      const expenses = await this.expenseRepository.find();
      return {
        expenses: expenses,
      };
    } catch (error: any) {
      throw new InternalServerErrorException(
        'Não foi possível listar as despesas',
      );
    }
  }

  async findOne(id: number) {
    try {
      const expense = await this.expenseRepository.findOneBy({ id });

      if (!expense) throw new NotFoundException('Despesa não encontrada');

      return {
        expense: expense,
      };
    } catch (error: any) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        'Não foi possível buscar despesa.',
      );
    }
  }
  @HttpCode(HttpStatus.CREATED)
  async create(name: string, value_expense: number) {
    try {
      const expense = this.expenseRepository.create({
        name,
        value_expense,
      });
      const saved = await this.expenseRepository.save(expense);

      return {
        expense: saved,
      };
    } catch (error: any) {
      throw new InternalServerErrorException('Não foi possível criar despesa.');
    }
  }

  async update(id: number, name: string, value_expense: number) {
    try {
      const expense = await this.expenseRepository.findOneBy({ id });

      if (!expense) {
        throw new NotFoundException('Despesa não encontrada');
      }

      await this.expenseRepository.update(expense.id, { name, value_expense });

      return {
        id: Number(id),
        message: 'Despesa alterada',
      };
    } catch (error: any) {
      if (error instanceof NotFoundException) throw error;

      throw new InternalServerErrorException(
        'Não foi possível alterar despesa.',
      );
    }
  }

  async remove(id: number) {
    try {
      const expense = await this.expenseRepository.findOneBy({ id });

      if (!expense) {
        throw new NotFoundException('Despesa não encontrada');
      }

      await this.expenseRepository.delete(expense.id);

      return {
        message: 'Despesa apagada',
      };
    } catch (error: any) {
      if (error instanceof NotFoundException) throw new NotFoundException();
      throw new InternalServerErrorException(
        'Não foi possível apagar a despesa.',
      );
    }
  }
}
