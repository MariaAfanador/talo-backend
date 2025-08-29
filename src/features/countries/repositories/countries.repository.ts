import { Countries } from '@/database/entities/countries.entity';
import { InjectRepository } from '@nestjs/typeorm';
import {
  DeepPartial,
  FindOptionsOrder,
  FindOptionsSelect,
  Repository,
} from 'typeorm';

export class CountriesRepository {
  constructor(
    @InjectRepository(Countries) private repository: Repository<Countries>,
  ) {}

  find(order: FindOptionsOrder<Countries> = { createdAt: 'DESC' }) {
    return this.repository.find({ order });
  }

  findById(id: string, select?: FindOptionsSelect<Countries>) {
    return this.repository.findOne({ where: { id }, select });
  }

  findByName(name: string, select?: FindOptionsSelect<Countries>) {
    return this.repository.findOne({
      where: { name },
      select,
    });
  }

  create(entityLike: DeepPartial<Countries>) {
    const country = this.repository.create(entityLike);
    return this.repository.save(country);
  }

  update(id: string, country: Partial<Countries>) {
    return this.repository.update(id, country);
  }

  delete(id: string) {
    return this.repository.delete(id);
  }
}
