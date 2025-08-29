import { JobsService } from '../services/jobs.service';
import { JobsRepository } from '../repositories/jobs.repository';
import { Jobs } from '@/database/entities/jobs.entity';

describe('JobsService', () => {
  let service: JobsService;
  let repository: JobsRepository;

  beforeEach(() => {
    repository = { findAll: jest.fn() } as any;
    service = new JobsService(repository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call findAll on repository', async () => {
    const result: Jobs[] = [];
    (repository.findAll as jest.Mock).mockResolvedValue(result);
    expect(await service.findAll()).toBe(result);
    expect(repository.findAll).toHaveBeenCalled();
  });
});
