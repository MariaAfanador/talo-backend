import { StatesService } from '../services/states.service';
import { CreateStateDto } from '../dtos/request/create-state.dto';
import { UpdateStateDto } from '../dtos/request/update-state.dto';
export declare class StatesController {
    private readonly statesService;
    constructor(statesService: StatesService);
    find(): Promise<import("../../../database/entities/states.entity").States[]>;
    findById(id: string): Promise<import("../../../database/entities/states.entity").States>;
    create(createStateDto: CreateStateDto): Promise<import("../../../database/entities/states.entity").States>;
    update(id: string, updateStateDto: UpdateStateDto): Promise<void>;
    delete(id: string): Promise<void>;
}
