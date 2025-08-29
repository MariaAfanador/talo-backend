import { Injectable } from '@nestjs/common';
import { CitiesRepository } from '../repositories/cities.repository';
import { CreateCityDto } from '../dtos/request/create-city.dto';
import { UpdateCityDto } from '../dtos/request/update-city.dto';
import {
  CityAlreadyExistsException,
  CityNotFoundException,
} from '../exceptions/cities.exception';

@Injectable()
export class CitiesService {
  constructor(private readonly citiesRepository: CitiesRepository) {}

  find() {
    return this.citiesRepository.find();
  }

  async findById(id: string) {
    const city = await this.citiesRepository.findById(id);
    if (!city) throw new CityNotFoundException();
    return city;
  }

  async create(createCityDto: CreateCityDto) {
    const { name } = createCityDto;
    const city = await this.citiesRepository.findByName(name, {
      name: true,
    });
    if (city) throw new CityAlreadyExistsException();
    return this.citiesRepository.create(createCityDto);
  }

  async update(id: string, updateCityDto: UpdateCityDto) {
    const city = await this.citiesRepository.findById(id, { id: true });
    if (!city) throw new CityNotFoundException();
    await this.citiesRepository.update(id, updateCityDto);
  }

  async delete(id: string) {
    const city = await this.citiesRepository.findById(id, { id: true });
    if (!city) throw new CityNotFoundException();
    await this.citiesRepository.delete(id);
  }
}
