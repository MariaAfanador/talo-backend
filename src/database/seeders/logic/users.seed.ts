import { DataSource } from 'typeorm';
import { Intentions, SignupSource } from '@/shared/enums/users.enum';
import { Users } from '@/database/entities/users.entity';
import { Cities } from '@/database/entities/cities.entity';
import { Categories } from '@/database/entities/categories.entity';
import { ZERO } from '@/shared/constants/numbers.constant';
import { fakerES as faker } from '@faker-js/faker';

type ProfessionCategory = 'Mascotas' | 'Tecnología' | 'Aseo' | 'Salud';
type ProfessionData = Record<ProfessionCategory, string[]>;

const professions: ProfessionData = {
  Mascotas: [
    'Cuidador y paseador de perros a domicilio',
    'Estilista y peluquero canino a domicilio',
    'Veterinario de mascotas a domicilio',
    'Adiestrador y terapeuta conductual de mascotas',
    'Especialista en cuidado y hospedaje de mascotas',
  ],
  Tecnología: [
    'Técnico reparador de computadoras y dispositivos móviles',
    'Especialista en soporte y mantenimiento de redes',
    'Instalador y configurador de sistemas de seguridad',
    'Desarrollador web y programador freelance',
    'Consultor en tecnología y transformación digital',
  ],
  Aseo: [
    'Especialista en limpieza y desinfección profesional',
    'Técnico en limpieza y mantenimiento de alfombras',
    'Experto en limpieza y restauración de muebles',
    'Profesional en limpieza y organización de espacios',
    'Especialista en limpieza y sanitización de oficinas',
  ],
  Salud: [
    'Enfermero y cuidador de personas mayores',
    'Fisioterapeuta y rehabilitador físico a domicilio',
    'Nutricionista y asesor en salud alimentaria',
    'Terapeuta y masajista profesional',
    'Psicólogo y consejero de bienestar emocional',
  ],
};

export const seedUsers = async (
  dataSource: DataSource,
  cities: Cities[],
  categories: Categories[],
): Promise<Users[]> => {
  const repository = dataSource.getRepository(Users);
  const count = await repository.count();
  if (count > ZERO) return repository.find();
  const password = 'wsMaster123.';
  const getRandomProfessionAndCategory = () => {
    const categoryNames = Object.keys(professions) as ProfessionCategory[];
    const categoryName =
      categoryNames[Math.floor(Math.random() * categoryNames.length)];
    const professionsArray = professions[categoryName];
    const professionIndex = Math.floor(Math.random() * professionsArray.length);
    const profession = professionsArray[professionIndex];
    const category = categories.find((c) => c.name === categoryName);
    return { profession, category };
  };
  const fakeUsers = faker.helpers.multiple(
    () => {
      const { profession, category } = getRandomProfessionAndCategory();
      return repository.create({
        name: faker.person.firstName(),
        lastName: faker.person.lastName(),
        email: faker.internet.email(),
        image: faker.image.avatar(),
        password,
        signupSource: SignupSource.LOCAL,
        intentions: [Intentions.OFFERER, Intentions.REQUESTER],
        cities: cities[ZERO],
        profession,
        categories: category ? [category] : [],
        bio: faker.lorem.paragraph(),
      });
    },
    {
      count: 16,
    },
  );
  return repository.save([
    repository.create({
      name: faker.person.firstName(),
      lastName: faker.person.lastName(),
      email: 'ws@mail.com',
      image: faker.image.avatar(),
      password,
      signupSource: SignupSource.LOCAL,
      isAdmin: true,
      intentions: [Intentions.OFFERER, Intentions.REQUESTER],
      cities: cities[ZERO],
    }),
    ...fakeUsers,
  ]);
};
