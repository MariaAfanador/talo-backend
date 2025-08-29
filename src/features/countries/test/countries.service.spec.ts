import { CountriesService } from '../services/countries.service';
import { CountriesRepository } from '../repositories/countries.repository';
import { Countries } from '@/database/entities/countries.entity';

describe('CountriesService', () => {
  let service: CountriesService;
  let repository: CountriesRepository;

  beforeEach(() => {
    repository = { findAll: jest.fn() } as any;
    service = new CountriesService(repository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call findAll on repository', async () => {
    const result: Countries[] = [];
    (repository.findAll as jest.Mock).mockResolvedValue(result);
    expect(await service.findAll()).toBe(result);
    expect(repository.findAll).toHaveBeenCalled();
  });
});
