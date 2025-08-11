import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Note } from './entities/note.entity';
import { Category } from '../categories/entities/category.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private notesRepository: Repository<Note>,
    private dataSource: DataSource,
  ) { }

  create(createNoteDto: CreateNoteDto): Promise<Note> {
    const note = this.notesRepository.create(createNoteDto);
    return this.notesRepository.save(note);
  }

  findAll(): Promise<Note[]> {
    return this.notesRepository.find({ where: { archived: false } });
  }

  findArchived(): Promise<Note[]> {
    return this.notesRepository.find({ where: { archived: true } });
  }

  async findOne(id: number): Promise<Note> {
    const note = await this.notesRepository.findOneBy({ id });
    if (!note) {
      throw new NotFoundException(`Note with ID ${id} not found`);
    }
    return note;
  }

  async update(id: number, updateNoteDto: UpdateNoteDto): Promise<Note> {
    await this.notesRepository.update(id, updateNoteDto);
    const note = await this.notesRepository.findOneBy({ id });
    if (!note) {
      throw new NotFoundException(`Cannot update: Note with ID ${id} not found`);
    }
    return note;
  }

  async remove(id: number): Promise<void> {
    const note = await this.notesRepository.findOneBy({ id });
    if (!note) {
      throw new NotFoundException(`Cannot delete: Note with ID ${id} not found`);
    }
    await this.notesRepository.delete(id);
  }


  async archive(id: number): Promise<Note> {
    await this.notesRepository.update(id, { archived: true });
    const note = await this.notesRepository.findOneBy({ id });
    if (!note) {
      throw new NotFoundException(`Cannot archive: Note with ID ${id} not found`);
    }
    return note;
  }

  async unarchive(id: number): Promise<Note> {
    await this.notesRepository.update(id, { archived: false });
    const note = await this.notesRepository.findOneBy({ id });
    if (!note) {
      throw new NotFoundException(`Cannot unarchive: Note with ID ${id} not found`);
    }
    return note;
  }

  // Services related to categories

  async addCategoryToNote(noteId: number, categoryName: string): Promise<Note> {
    const note = await this.notesRepository.findOne({
      where: { id: noteId },
      relations: ['categories'],
    });

    if (!note) {
      throw new NotFoundException(`Cannot add category: Note ${noteId} not found`);
    }

    const categoryRepo = this.dataSource.getRepository(Category);
    let category = await categoryRepo.findOne({ where: { name: categoryName } });

    if (!category) {
      category = categoryRepo.create({ name: categoryName });
      await categoryRepo.save(category);
    }

    const alreadyAssigned = note.categories.some(cat => cat.name === categoryName);

    if (alreadyAssigned) {
      throw new ConflictException(`Category "${categoryName}" is already assigned.`);
    }

    note.categories = [...note.categories, category];
    return this.notesRepository.save(note);
  }

  async removeCategoryFromNote(noteId: number, categoryId: number): Promise<Note> {
    const note = await this.notesRepository.findOne({
      where: { id: noteId }
    });

    if (!note) {
      throw new NotFoundException(`Cannot remove category: Note ${noteId} not found`);
    }

    const categoryIndex = note.categories.findIndex(cat => cat.id === categoryId);

    if (categoryIndex === -1) {
      throw new NotFoundException(
        `Category with ID ${categoryId} is not assigned to Note ${noteId}`,
      );
    }

    note.categories.splice(categoryIndex, 1);
    return this.notesRepository.save(note);
  }
  
  async findByCategory(categoryName: string): Promise<Note[]> {
    return this.notesRepository
      .createQueryBuilder('note')
      .leftJoinAndSelect('note.categories', 'category')
      .where('category.name = :name', { name: categoryName })
      .andWhere('note.archived = false')
      .getMany();
  }

 
}
