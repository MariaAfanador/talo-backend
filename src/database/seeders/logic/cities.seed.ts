import { DataSource } from 'typeorm';
import { Cities } from '@/database/entities/cities.entity';
import { States } from '@/database/entities/states.entity';
import { ZERO } from '@/shared/constants/numbers.constant';

export const seedCities = async (
  dataSource: DataSource,
  states: States[],
): Promise<Cities[]> => {
  const repository = dataSource.getRepository(Cities);
  const count = await repository.count();
  if (count > ZERO) return repository.find();
  return repository.save([
    repository.create({ name: 'Bogotá', states: states[ZERO] }),
  ]);
};
