import { MessagesService } from '../services/messages.service';
import { CreateMessageDto } from '../dtos/request/create-message.dto';
import { UpdateMessageDto } from '../dtos/request/update-message.dto';
export declare class MessagesController {
    private readonly messagesService;
    constructor(messagesService: MessagesService);
    find(): Promise<import("../../../database/entities/messages.entity").Messages[]>;
    findById(id: string): Promise<import("../../../database/entities/messages.entity").Messages>;
    create(createMessageDto: CreateMessageDto): Promise<import("../../../database/entities/messages.entity").Messages>;
    update(id: string, updateMessageDto: UpdateMessageDto): Promise<void>;
    delete(id: string): Promise<void>;
}
