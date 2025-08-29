import { Reviews } from '@/database/entities/reviews.entity';
import { InjectRepository } from '@nestjs/typeorm';
import {
  DeepPartial,
  FindOptionsOrder,
  FindOptionsSelect,
  Repository,
} from 'typeorm';

export class ReviewsRepository {
  constructor(
    @InjectRepository(Reviews) private repository: Repository<Reviews>,
  ) {}

  find(order: FindOptionsOrder<Reviews> = { createdAt: 'DESC' }) {
    return this.repository.find({ order });
  }

  findById(id: string, select?: FindOptionsSelect<Reviews>) {
    return this.repository.findOne({ where: { id }, select });
  }

  findByComment(comment: string, select?: FindOptionsSelect<Reviews>) {
    return this.repository.findOne({
      where: { comment },
      select,
    });
  }

  create(entityLike: DeepPartial<Reviews>) {
    const category = this.repository.create(entityLike);
    return this.repository.save(category);
  }

  update(id: string, category: Partial<Reviews>) {
    return this.repository.update(id, category);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
