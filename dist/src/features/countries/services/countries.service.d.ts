import { CountriesRepository } from '../repositories/countries.repository';
import { CreateCountryDto } from '../dtos/request/create-country.dto';
import { UpdateCountryDto } from '../dtos/request/update-country.dto';
export declare class CountriesService {
    private readonly countriesRepository;
    constructor(countriesRepository: CountriesRepository);
    find(): Promise<import("../../../database/entities/countries.entity").Countries[]>;
    findById(id: string): Promise<import("../../../database/entities/countries.entity").Countries>;
    create(createCountryDto: CreateCountryDto): Promise<import("../../../database/entities/countries.entity").Countries>;
    update(id: string, updateCountryDto: UpdateCountryDto): Promise<void>;
    delete(id: string): Promise<void>;
}
