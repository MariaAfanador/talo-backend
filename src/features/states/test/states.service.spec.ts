import { StatesService } from '../services/states.service';
import { StatesRepository } from '../repositories/states.repository';
import { States } from '@/database/entities/states.entity';

describe('StatesService', () => {
  let service: StatesService;
  let repository: StatesRepository;

  beforeEach(() => {
    repository = { findAll: jest.fn() } as any;
    service = new StatesService(repository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call findAll on repository', async () => {
    const result: States[] = [];
    (repository.findAll as jest.Mock).mockResolvedValue(result);
    expect(await service.findAll()).toBe(result);
    expect(repository.findAll).toHaveBeenCalled();
  });
});
