import { Cities } from '@/database/entities/cities.entity';
import { InjectRepository } from '@nestjs/typeorm';
import {
  DeepPartial,
  FindOptionsOrder,
  FindOptionsSelect,
  Repository,
} from 'typeorm';

export class CitiesRepository {
  constructor(
    @InjectRepository(Cities) private repository: Repository<Cities>,
  ) {}

  find(order: FindOptionsOrder<Cities> = { createdAt: 'DESC' }) {
    return this.repository.find({ order });
  }

  findById(id: string, select?: FindOptionsSelect<Cities>) {
    return this.repository.findOne({ where: { id }, select });
  }

  findByName(name: string, select?: FindOptionsSelect<Cities>) {
    return this.repository.findOne({
      where: { name },
      select,
    });
  }

  create(entityLike: DeepPartial<Cities>) {
    const city = this.repository.create(entityLike);
    return this.repository.save(city);
  }

  update(id: string, city: Partial<Cities>) {
    return this.repository.update(id, city);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
