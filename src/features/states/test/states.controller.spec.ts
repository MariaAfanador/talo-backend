import { StatesController } from '../controllers/states.controller';
import { StatesService } from '../services/states.service';
import { States } from '@/database/entities/states.entity';

describe('StatesController', () => {
  let controller: StatesController;
  let service: StatesService;

  beforeEach(() => {
    service = { findAll: jest.fn() } as any;
    controller = new StatesController(service);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call findAll on service', async () => {
    const result: States[] = [];
    (service.findAll as jest.Mock).mockResolvedValue(result);
    expect(await controller.findAll()).toBe(result);
    expect(service.findAll).toHaveBeenCalled();
  });
});
