import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InventoryService } from 'inventory/inventory.service';
import { InventoryController } from 'inventory/inventory.controller';
import { Product } from 'inventory/product.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  providers: [InventoryService],
  controllers: [InventoryController],
})
export class InventoryModule {}
