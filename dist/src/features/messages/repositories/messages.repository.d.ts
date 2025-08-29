import { Messages } from '@/database/entities/messages.entity';
import { DeepPartial, FindOptionsOrder, FindOptionsSelect, Repository } from 'typeorm';
export declare class MessagesRepository {
    private repository;
    constructor(repository: Repository<Messages>);
    find(order?: FindOptionsOrder<Messages>): Promise<Messages[]>;
    findById(id: string, select?: FindOptionsSelect<Messages>): Promise<Messages | null>;
    findByContent(content: string, select?: FindOptionsSelect<Messages>): Promise<Messages | null>;
    create(entityLike: DeepPartial<Messages>): Promise<Messages>;
    update(id: string, category: Partial<Messages>): Promise<import("typeorm").UpdateResult>;
    delete(id: string): Promise<import("typeorm").DeleteResult>;
}
