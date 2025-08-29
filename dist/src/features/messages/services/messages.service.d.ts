import { MessagesRepository } from '../repositories/messages.repository';
import { CreateMessageDto } from '../dtos/request/create-message.dto';
import { UpdateMessageDto } from '../dtos/request/update-message.dto';
export declare class MessagesService {
    private readonly messagesRepository;
    constructor(messagesRepository: MessagesRepository);
    find(): Promise<import("../../../database/entities/messages.entity").Messages[]>;
    findById(id: string): Promise<import("../../../database/entities/messages.entity").Messages>;
    create(createMessageDto: CreateMessageDto): Promise<import("../../../database/entities/messages.entity").Messages>;
    update(id: string, updateMessageDto: UpdateMessageDto): Promise<void>;
    delete(id: string): Promise<void>;
}
