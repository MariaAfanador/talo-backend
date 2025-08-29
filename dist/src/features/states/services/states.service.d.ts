import { StatesRepository } from '../repositories/states.repository';
import { CreateStateDto } from '../dtos/request/create-state.dto';
import { UpdateStateDto } from '../dtos/request/update-state.dto';
export declare class StatesService {
    private readonly statesRepository;
    constructor(statesRepository: StatesRepository);
    find(): Promise<import("../../../database/entities/states.entity").States[]>;
    findById(id: string): Promise<import("../../../database/entities/states.entity").States>;
    create(createStateDto: CreateStateDto): Promise<import("../../../database/entities/states.entity").States>;
    update(id: string, updateStateDto: UpdateStateDto): Promise<void>;
    delete(id: string): Promise<void>;
}
