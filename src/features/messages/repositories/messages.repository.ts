import { Messages } from '@/database/entities/messages.entity';
import { InjectRepository } from '@nestjs/typeorm';
import {
  DeepPartial,
  FindOptionsOrder,
  FindOptionsSelect,
  Repository,
} from 'typeorm';

export class MessagesRepository {
  constructor(
    @InjectRepository(Messages) private repository: Repository<Messages>,
  ) {}

  find(order: FindOptionsOrder<Messages> = { createdAt: 'DESC' }) {
    return this.repository.find({ order });
  }

  findById(id: string, select?: FindOptionsSelect<Messages>) {
    return this.repository.findOne({ where: { id }, select });
  }

  findByContent(content: string, select?: FindOptionsSelect<Messages>) {
    return this.repository.findOne({
      where: { content },
      select,
    });
  }

  create(entityLike: DeepPartial<Messages>) {
    const category = this.repository.create(entityLike);
    return this.repository.save(category);
  }

  update(id: string, category: Partial<Messages>) {
    return this.repository.update(id, category);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
