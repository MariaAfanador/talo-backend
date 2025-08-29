import { CitiesService } from '../services/cities.service';
import { CreateCityDto } from '../dtos/request/create-city.dto';
import { UpdateCityDto } from '../dtos/request/update-city.dto';
export declare class CitiesController {
    private readonly citiesService;
    constructor(citiesService: CitiesService);
    find(): Promise<import("../../../database/entities/cities.entity").Cities[]>;
    findById(id: string): Promise<import("../../../database/entities/cities.entity").Cities>;
    create(createCityDto: CreateCityDto): Promise<import("../../../database/entities/cities.entity").Cities>;
    update(id: string, updateCityDto: UpdateCityDto): Promise<void>;
    delete(id: string): Promise<void>;
}
