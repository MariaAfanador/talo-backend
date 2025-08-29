import { CitiesRepository } from '../repositories/cities.repository';
import { CreateCityDto } from '../dtos/request/create-city.dto';
import { UpdateCityDto } from '../dtos/request/update-city.dto';
export declare class CitiesService {
    private readonly citiesRepository;
    constructor(citiesRepository: CitiesRepository);
    find(): Promise<import("../../../database/entities/cities.entity").Cities[]>;
    findById(id: string): Promise<import("../../../database/entities/cities.entity").Cities>;
    create(createCityDto: CreateCityDto): Promise<import("../../../database/entities/cities.entity").Cities>;
    update(id: string, updateCityDto: UpdateCityDto): Promise<void>;
    delete(id: string): Promise<void>;
}
