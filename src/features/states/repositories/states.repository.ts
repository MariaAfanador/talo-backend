import { States } from '@/database/entities/states.entity';
import { InjectRepository } from '@nestjs/typeorm';
import {
  DeepPartial,
  FindOptionsOrder,
  FindOptionsSelect,
  Repository,
} from 'typeorm';

export class StatesRepository {
  constructor(
    @InjectRepository(States) private repository: Repository<States>,
  ) {}

  find(order: FindOptionsOrder<States> = { createdAt: 'DESC' }) {
    return this.repository.find({ order });
  }

  findById(id: string, select?: FindOptionsSelect<States>) {
    return this.repository.findOne({ where: { id }, select });
  }

  findByName(name: string, select?: FindOptionsSelect<States>) {
    return this.repository.findOne({
      where: { name },
      select,
    });
  }

  create(entityLike: DeepPartial<States>) {
    const category = this.repository.create(entityLike);
    return this.repository.save(category);
  }

  update(id: string, category: Partial<States>) {
    return this.repository.update(id, category);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
