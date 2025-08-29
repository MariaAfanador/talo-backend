import { Injectable } from '@nestjs/common';
import { MessagesRepository } from '../repositories/messages.repository';
import {
  MessageNotFoundException,
  MessageAlreadyExistsException,
} from '../exceptions/messages.exception';
import { CreateMessageDto } from '../dtos/request/create-message.dto';
import { UpdateMessageDto } from '../dtos/request/update-message.dto';

@Injectable()
export class MessagesService {
  constructor(private readonly messagesRepository: MessagesRepository) {}

  find() {
    return this.messagesRepository.find();
  }

  async findById(id: string) {
    const message = await this.messagesRepository.findById(id);
    if (!message) throw new MessageNotFoundException();
    return message;
  }

  async create(createMessageDto: CreateMessageDto) {
    const { content } = createMessageDto;
    const message = await this.messagesRepository.findByContent(content, {
      content: true,
    });
    if (message) throw new MessageAlreadyExistsException();
    return this.messagesRepository.create(createMessageDto);
  }

  async update(id: string, updateMessageDto: UpdateMessageDto) {
    const message = await this.messagesRepository.findById(id, { id: true });
    if (!message) throw new MessageNotFoundException();
    await this.messagesRepository.update(id, updateMessageDto);
  }

  async delete(id: string) {
    const message = await this.messagesRepository.findById(id, { id: true });
    if (!message) throw new MessageNotFoundException();
    await this.messagesRepository.delete(id);
  }
}
