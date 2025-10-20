import { DataSource } from 'typeorm';
import { Product } from './inventory/product.entity';

const dataSource = new DataSource({
  type: 'sqlite',
  database: 'inventory_db.sqlite',
  synchronize: true,
  logging: false,
  entities: [Product],
});

async function seed() {
  await dataSource.initialize();

  const productRepo = dataSource.getRepository(Product);

  const products = [
    { name: 'Laptop', description: 'Gaming Laptop', price: 1500, quantity: 10 },
    { name: 'Phone', description: 'Smartphone', price: 800, quantity: 25 },
    {
      name: 'Headphones',
      description: 'Noise Cancelling',
      price: 200,
      quantity: 50,
    },
  ];

  for (const p of products) {
    const existing = await productRepo.findOneBy({ name: p.name });
    if (!existing) {
      const product = productRepo.create(p);
      await productRepo.save(product);
    }
  }

  console.log('Seed data inserted ✅');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
