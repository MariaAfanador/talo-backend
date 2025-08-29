import { ReviewsController } from '../controllers/reviews.controller';
import { ReviewsService } from '../services/reviews.service';
import { Reviews } from '@/database/entities/reviews.entity';

describe('ReviewsController', () => {
  let controller: ReviewsController;
  let service: ReviewsService;

  beforeEach(() => {
    service = { findAll: jest.fn() } as any;
    controller = new ReviewsController(service);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call findAll on service', async () => {
    const result: Reviews[] = [];
    (service.findAll as jest.Mock).mockResolvedValue(result);
    expect(await controller.findAll()).toBe(result);
    expect(service.findAll).toHaveBeenCalled();
  });
});
