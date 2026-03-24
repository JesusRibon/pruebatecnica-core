import { Controller, Get, Query } from '@nestjs/common';
import { SalesQueryDto } from './dto/sales-query.dto';
import { SalesService } from './sales.service';

@Controller('ventas')
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Get()
  findAll(
    @Query('fechaInicio') fechaInicio?: string,
    @Query('fechaFin') fechaFin?: string,
  ): Promise<unknown[]> {
    const query: SalesQueryDto = { fechaInicio, fechaFin };

    return this.salesService.findAll(query);
  }
}
