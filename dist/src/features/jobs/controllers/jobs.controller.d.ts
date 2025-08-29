import { JobsService } from '../services/jobs.service';
import { CreateJobDto } from '../dtos/request/create-job.dto';
import { UpdateJobDto } from '../dtos/request/update-job.dto';
export declare class JobsController {
    private readonly jobsService;
    constructor(jobsService: JobsService);
    find(): Promise<import("../../../database/entities/jobs.entity").Jobs[]>;
    findById(id: string): Promise<import("../../../database/entities/jobs.entity").Jobs>;
    create(createJobDto: CreateJobDto): Promise<import("../../../database/entities/jobs.entity").Jobs>;
    update(id: string, updateJobDto: UpdateJobDto): Promise<void>;
    delete(id: string): Promise<void>;
}
