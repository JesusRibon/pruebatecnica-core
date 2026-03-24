import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class SalesRepository {
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
  ) {}

  findAll(): Promise<unknown[]> {
    return this.dataSource.query(`
      SELECT
        v.IdVenta,
        v.FechaVenta,
        vd.IdDetalle,
        p.IdProducto,
        p.Nombre AS NombreProducto,
        vd.Cantidad,
        vd.PrecioUnitario,
        (vd.Cantidad * vd.PrecioUnitario) AS Subtotal
      FROM Venta v
      INNER JOIN VentaDetalle vd ON v.IdVenta = vd.IdVenta
      INNER JOIN Producto p ON vd.IdProducto = p.IdProducto
      ORDER BY v.FechaVenta, v.IdVenta
    `);
  }

  findByDateRange(fechaInicio: string, fechaFin: string): Promise<unknown[]> {
    return this.dataSource.query(
      'EXEC sp_ObtenerVentasPorRangoFecha @0, @1',
      [fechaInicio, fechaFin],
    );
  }
}
