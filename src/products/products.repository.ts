import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
  ) {}

  findAll(): Promise<unknown[]> {
    return this.dataSource.query(
      `
        SELECT *
        FROM Producto
        ORDER BY IdProducto
      `,
    );
  }
}
