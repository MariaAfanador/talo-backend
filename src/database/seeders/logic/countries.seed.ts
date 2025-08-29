import { DataSource } from 'typeorm';
import { Countries } from '@/database/entities/countries.entity';
import { ZERO } from '@/shared/constants/numbers.constant';

export const seedCountries = async (
  dataSource: DataSource,
): Promise<Countries[]> => {
  const repository = dataSource.getRepository(Countries);
  const count = await repository.count();
  if (count > ZERO) return repository.find();
  return repository.save([repository.create({ name: 'Colombia', code: 'CO' })]);
};
