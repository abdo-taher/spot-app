import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || 'spot_app',
  password: process.env.DB_PASSWORD || 'secret',
  database: process.env.DB_DATABASE || 'spot_app',
  autoLoadEntities: true,
  synchronize: false,
};