import { DataSource } from 'typeorm';
import { Note } from './notes/entities/note.entity';
import { Category } from './categories/entities/category.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'root',
  password: 'root',
  database: 'notesdb',
  synchronize: false,
  migrations: ['src/migrations/*{.ts,.js}'],
  entities: [Note, Category],
});
