import { Jobs } from '@/database/entities/jobs.entity';
import { InjectRepository } from '@nestjs/typeorm';
import {
  DeepPartial,
  FindOptionsOrder,
  FindOptionsSelect,
  Repository,
} from 'typeorm';

export class JobsRepository {
  constructor(@InjectRepository(Jobs) private repository: Repository<Jobs>) {}

  find(order: FindOptionsOrder<Jobs> = { createdAt: 'DESC' }) {
    return this.repository.find({ order });
  }

  findById(id: string, select?: FindOptionsSelect<Jobs>) {
    return this.repository.findOne({ where: { id }, select });
  }

  findByTitle(title: string, select?: FindOptionsSelect<Jobs>) {
    return this.repository.findOne({
      where: { title },
      select,
    });
  }

  create(entityLike: DeepPartial<Jobs>) {
    const category = this.repository.create(entityLike);
    return this.repository.save(category);
  }

  update(id: string, category: Partial<Jobs>) {
    return this.repository.update(id, category);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
