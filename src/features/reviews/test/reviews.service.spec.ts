import { ReviewsService } from '../services/reviews.service';
import { ReviewsRepository } from '../repositories/reviews.repository';
import { Reviews } from '@/database/entities/reviews.entity';

describe('ReviewsService', () => {
  let service: ReviewsService;
  let repository: ReviewsRepository;

  beforeEach(() => {
    repository = { findAll: jest.fn() } as any;
    service = new ReviewsService(repository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call findAll on repository', async () => {
    const result: Reviews[] = [];
    (repository.findAll as jest.Mock).mockResolvedValue(result);
    expect(await service.findAll()).toBe(result);
    expect(repository.findAll).toHaveBeenCalled();
  });
});
