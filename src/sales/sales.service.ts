import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { SalesQueryDto } from './dto/sales-query.dto';
import { SalesRepository } from './sales.repository';

@Injectable()
export class SalesService {
  constructor(private readonly salesRepository: SalesRepository) {}

  async findAll(query: SalesQueryDto): Promise<unknown[]> {
    const { fechaInicio, fechaFin } = query;

    if (!fechaInicio && !fechaFin) {
      return this.getAllSales();
    }

    if (!fechaInicio || !fechaFin) {
      throw new BadRequestException(
        'Debe enviar fechaInicio y fechaFin para filtrar las ventas.',
      );
    }

    this.validateDateRange(fechaInicio, fechaFin);

    try {
      return await this.salesRepository.findByDateRange(fechaInicio, fechaFin);
    } catch {
      throw new InternalServerErrorException(
        'No fue posible consultar las ventas filtradas.',
      );
    }
  }

  private async getAllSales(): Promise<unknown[]> {
    try {
      return await this.salesRepository.findAll();
    } catch {
      throw new InternalServerErrorException(
        'No fue posible consultar las ventas.',
      );
    }
  }

  private validateDateRange(fechaInicio: string, fechaFin: string): void {
    if (!this.isValidDate(fechaInicio) || !this.isValidDate(fechaFin)) {
      throw new BadRequestException(
        'Las fechas deben tener formato válido .',
      );
    }

    if (fechaInicio > fechaFin) {
      throw new BadRequestException(
        'La fecha de inicio no puede ser mayor que la fecha fin.',
      );
    }
  }

  private isValidDate(value: string): boolean {
    return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));
  }
}
