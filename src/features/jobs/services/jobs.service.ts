import { Injectable } from '@nestjs/common';
import { JobsRepository } from '../repositories/jobs.repository';
import {
  JobNotFoundException,
  JobAlreadyExistsException,
} from '../exceptions/jobs.exception';
import { CreateJobDto } from '../dtos/request/create-job.dto';
import { UpdateJobDto } from '../dtos/request/update-job.dto';

@Injectable()
export class JobsService {
  constructor(private readonly jobsRepository: JobsRepository) {}

  find() {
    return this.jobsRepository.find();
  }

  async findById(id: string) {
    const job = await this.jobsRepository.findById(id);
    if (!job) throw new JobNotFoundException();
    return job;
  }

  async create(createJobDto: CreateJobDto) {
    const { title } = createJobDto;
    const job = await this.jobsRepository.findByTitle(title, {
      title: true,
    });
    if (job) throw new JobAlreadyExistsException();
    return this.jobsRepository.create(createJobDto);
  }

  async update(id: string, updateJobDto: UpdateJobDto) {
    const job = await this.jobsRepository.findById(id, { id: true });
    if (!job) throw new JobNotFoundException();
    await this.jobsRepository.update(id, updateJobDto);
  }

  async delete(id: string) {
    const job = await this.jobsRepository.findById(id, { id: true });
    if (!job) throw new JobNotFoundException();
    await this.jobsRepository.delete(id);
  }
}
