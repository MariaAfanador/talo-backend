import { CountriesService } from '../services/countries.service';
import { CreateCountryDto } from '../dtos/request/create-country.dto';
import { UpdateCountryDto } from '../dtos/request/update-country.dto';
export declare class CountriesController {
    private readonly countriesService;
    constructor(countriesService: CountriesService);
    find(): Promise<import("../../../database/entities/countries.entity").Countries[]>;
    findById(id: string): Promise<import("../../../database/entities/countries.entity").Countries>;
    create(createCountryDto: CreateCountryDto): Promise<import("../../../database/entities/countries.entity").Countries>;
    update(id: string, updateCountryDto: UpdateCountryDto): Promise<void>;
    delete(id: string): Promise<void>;
}
