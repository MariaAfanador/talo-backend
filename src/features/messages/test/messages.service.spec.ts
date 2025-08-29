import { MessagesService } from '../services/messages.service';
import { MessagesRepository } from '../repositories/messages.repository';
import { Messages } from '@/database/entities/messages.entity';

describe('MessagesService', () => {
  let service: MessagesService;
  let repository: MessagesRepository;

  beforeEach(() => {
    repository = { findAll: jest.fn() } as any;
    service = new MessagesService(repository);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call findAll on repository', async () => {
    const result: Messages[] = [];
    (repository.findAll as jest.Mock).mockResolvedValue(result);
    expect(await service.findAll()).toBe(result);
    expect(repository.findAll).toHaveBeenCalled();
  });
});
