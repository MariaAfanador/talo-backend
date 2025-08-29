import { JobsRepository } from '../repositories/jobs.repository';
import { CreateJobDto } from '../dtos/request/create-job.dto';
import { UpdateJobDto } from '../dtos/request/update-job.dto';
export declare class JobsService {
    private readonly jobsRepository;
    constructor(jobsRepository: JobsRepository);
    find(): Promise<import("../../../database/entities/jobs.entity").Jobs[]>;
    findById(id: string): Promise<import("../../../database/entities/jobs.entity").Jobs>;
    create(createJobDto: CreateJobDto): Promise<import("../../../database/entities/jobs.entity").Jobs>;
    update(id: string, updateJobDto: UpdateJobDto): Promise<void>;
    delete(id: string): Promise<void>;
}
