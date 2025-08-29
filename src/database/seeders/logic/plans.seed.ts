import { DataSource } from 'typeorm';
import { Plans } from '@/database/entities/plans.entity';
import { ZERO } from '@/shared/constants/numbers.constant';

export const seedPlans = async (dataSource: DataSource): Promise<Plans[]> => {
  const repository = dataSource.getRepository(Plans);
  const count = await repository.count();
  if (count > ZERO) return repository.find();
  return repository.save([
    repository.create({
      name: 'Premium',
      description: 'Acceso a todas las funcionalidades premium',
      price: 50000,
    }),
  ]);
};
