import { DataSource } from 'typeorm';
import { States } from '@/database/entities/states.entity';
import { Countries } from '@/database/entities/countries.entity';
import { ZERO } from '@/shared/constants/numbers.constant';

export const seedStates = async (
  dataSource: DataSource,
  countries: Countries[],
): Promise<States[]> => {
  const repository = dataSource.getRepository(States);
  const count = await repository.count();
  if (count > ZERO) return repository.find();
  return repository.save([
    repository.create({
      name: 'Cundinamarca',
      countries: countries[ZERO],
    }),
  ]);
};
