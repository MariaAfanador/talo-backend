import { CitiesService } from '../services/cities.service';
import { CitiesRepository } from '../repositories/cities.repository';
import { Cities } from '@/database/entities/cities.entity';

describe('CitiesService', () => {
  let service: CitiesService;
  let repository: CitiesRepository;

  beforeEach(() => {
    repository = { findAll: jest.fn() } as any;
    service = new CitiesService(repository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call findAll on repository', async () => {
    const result: Cities[] = [];
    (repository.findAll as jest.Mock).mockResolvedValue(result);
    expect(await service.findAll()).toBe(result);
    expect(repository.findAll).toHaveBeenCalled();
  });
});
