import { CitiesController } from '../controllers/cities.controller';
import { CitiesService } from '../services/cities.service';
import { Cities } from '@/database/entities/cities.entity';

describe('CitiesController', () => {
  let controller: CitiesController;
  let service: CitiesService;

  beforeEach(() => {
    service = { findAll: jest.fn() } as any;
    controller = new CitiesController(service);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call findAll on service', async () => {
    const result: Cities[] = [];
    (service.findAll as jest.Mock).mockResolvedValue(result);
    expect(await controller.findAll()).toBe(result);
    expect(service.findAll).toHaveBeenCalled();
  });
});
