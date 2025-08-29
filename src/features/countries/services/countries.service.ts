import { Injectable } from '@nestjs/common';
import { CountriesRepository } from '../repositories/countries.repository';
import { CreateCountryDto } from '../dtos/request/create-country.dto';
import { UpdateCountryDto } from '../dtos/request/update-country.dto';
import {
  CountryAlreadyExistsException,
  CountryNotFoundException,
} from '../exceptions/countries.exception';

@Injectable()
export class CountriesService {
  constructor(private readonly countriesRepository: CountriesRepository) {}

  find() {
    return this.countriesRepository.find();
  }

  async findById(id: string) {
    const country = await this.countriesRepository.findById(id);
    if (!country) throw new CountryNotFoundException();
    return country;
  }

  async create(createCountryDto: CreateCountryDto) {
    const { name } = createCountryDto;
    const country = await this.countriesRepository.findByName(name, {
      name: true,
    });
    if (country) throw new CountryAlreadyExistsException();
    return this.countriesRepository.create(createCountryDto);
  }

  async update(id: string, updateCountryDto: UpdateCountryDto) {
    const country = await this.countriesRepository.findById(id, { id: true });
    if (!country) throw new CountryNotFoundException();
    await this.countriesRepository.update(id, updateCountryDto);
  }

  async delete(id: string) {
    const country = await this.countriesRepository.findById(id, { id: true });
    if (!country) throw new CountryNotFoundException();
    await this.countriesRepository.delete(id);
  }
}
