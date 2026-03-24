import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { SalesModule } from './sales/sales.module';

const isTestEnvironment = process.env.JEST_WORKER_ID !== undefined;

@Module({
  imports: isTestEnvironment
    ? []
    : [
        TypeOrmModule.forRoot({
          type: 'mssql',
          host: process.env.DB_HOST ?? 'localhost',
          port: parseInt(process.env.DB_PORT ?? '1433', 10),
          username: process.env.DB_USERNAME ?? 'sa',
          password: process.env.DB_PASSWORD ?? 'ChangeMe123!',
          database: process.env.DB_NAME ?? 'master',
          autoLoadEntities: true,
          synchronize: false,
          options: {
            encrypt: (process.env.DB_ENCRYPT ?? 'false') === 'true',
            trustServerCertificate:
              (process.env.DB_TRUST_SERVER_CERTIFICATE ?? 'true') === 'true',
          },
        }),
        ProductsModule,
        SalesModule,
      ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
