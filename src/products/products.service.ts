import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ProductsRepository } from './products.repository';

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  async findAll(): Promise<unknown[]> {
    try {
      return await this.productsRepository.findAll();
    } catch {
      throw new InternalServerErrorException(
        'No fue posible consultar los productos.',
      );
    }
  }
}
