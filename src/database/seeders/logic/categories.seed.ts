import { DataSource } from 'typeorm';
import { Categories } from '@/database/entities/categories.entity';
import { ZERO } from '@/shared/constants/numbers.constant';

export const seedCategories = async (
  dataSource: DataSource,
): Promise<Categories[]> => {
  const repository = dataSource.getRepository(Categories);
  const count = await repository.count();
  if (count > ZERO) return repository.find();
  return repository.save([
    repository.create({ name: 'Aseo' }),
    repository.create({ name: 'Mascotas' }),
    repository.create({ name: 'Tecnología' }),
    repository.create({ name: 'Salud' }),
    repository.create({ name: 'Hogar' }),
    repository.create({ name: 'Deportes' }),
    repository.create({ name: 'Jardinería' }),
    repository.create({ name: 'Ropa' }),
    repository.create({ name: 'Juguetes' }),
    repository.create({ name: 'Alimentos' }),
    repository.create({ name: 'Libros' }),
    repository.create({ name: 'Muebles' }),
    repository.create({ name: 'Herramientas' }),
    repository.create({ name: 'Viajes' }),
    repository.create({ name: 'Belleza' }),
    repository.create({ name: 'Electrodomésticos' }),
    repository.create({ name: 'Automotriz' }),
    repository.create({ name: 'Oficina' }),
    repository.create({ name: 'Arte' }),
    repository.create({ name: 'Fotografía' }),
    repository.create({ name: 'Música' }),
    repository.create({ name: 'Cuidado Personal' }),
    repository.create({ name: 'Joyería' }),
    repository.create({ name: 'Bebés' }),
    repository.create({ name: 'Deportes al Aire Libre' }),
  ]);
};
