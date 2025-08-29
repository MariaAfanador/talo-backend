import { MessagesController } from '../controllers/messages.controller';
import { MessagesService } from '../services/messages.service';
import { Messages } from '@/database/entities/messages.entity';

describe('MessagesController', () => {
  let controller: MessagesController;
  let service: MessagesService;

  beforeEach(() => {
    service = { findAll: jest.fn() } as any;
    controller = new MessagesController(service);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call findAll on service', async () => {
    const result: Messages[] = [];
    (service.findAll as jest.Mock).mockResolvedValue(result);
    expect(await controller.findAll()).toBe(result);
    expect(service.findAll).toHaveBeenCalled();
  });
});
