import { JobsController } from '../controllers/jobs.controller';
import { JobsService } from '../services/jobs.service';
import { Jobs } from '@/database/entities/jobs.entity';

describe('JobsController', () => {
  let controller: JobsController;
  let service: JobsService;

  beforeEach(() => {
    service = { findAll: jest.fn() } as any;
    controller = new JobsController(service);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call findAll on service', async () => {
    const result: Jobs[] = [];
    (service.findAll as jest.Mock).mockResolvedValue(result);
    expect(await controller.findAll()).toBe(result);
    expect(service.findAll).toHaveBeenCalled();
  });
});
