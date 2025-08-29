import { CountriesController } from '../controllers/countries.controller';
import { CountriesService } from '../services/countries.service';
import { Countries } from '@/database/entities/countries.entity';

describe('CountriesController', () => {
  let controller: CountriesController;
  let service: CountriesService;

  beforeEach(() => {
    service = { findAll: jest.fn() } as any;
    controller = new CountriesController(service);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call findAll on service', async () => {
    const result: Countries[] = [];
    (service.findAll as jest.Mock).mockResolvedValue(result);
    expect(await controller.findAll()).toBe(result);
    expect(service.findAll).toHaveBeenCalled();
  });
});
