import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';
import { seedUsers } from './logic/users.seed';
import { seedCountries } from './logic/countries.seed';
import { seedStates } from './logic/states.seed';
import { seedCities } from './logic/cities.seed';
import { seedCategories } from './logic/categories.seed';
import { seedPlans } from './logic/plans.seed';

export class Main1752447367500 implements Seeder {
  track = false;

  public async run(dataSource: DataSource): Promise<void> {
    const countries = await seedCountries(dataSource);
    const states = await seedStates(dataSource, countries);
    const cities = await seedCities(dataSource, states);
    const categories = await seedCategories(dataSource);
    await seedUsers(dataSource, cities, categories);
    await seedPlans(dataSource);
  }
}
