import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InventoryModule } from 'inventory/inventory.module';
import { Product } from 'inventory/product.entity';

@Module({
  imports: [
    InventoryModule,
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'inventory_db.sqlite',
      entities: [Product],
      synchronize: true,
    }),
  ],
})
export class AppModule {}
