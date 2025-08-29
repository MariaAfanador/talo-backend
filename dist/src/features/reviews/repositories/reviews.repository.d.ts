import { Reviews } from '@/database/entities/reviews.entity';
import { DeepPartial, FindOptionsOrder, FindOptionsSelect, Repository } from 'typeorm';
export declare class ReviewsRepository {
    private repository;
    constructor(repository: Repository<Reviews>);
    find(order?: FindOptionsOrder<Reviews>): Promise<Reviews[]>;
    findById(id: string, select?: FindOptionsSelect<Reviews>): Promise<Reviews | null>;
    findByComment(comment: string, select?: FindOptionsSelect<Reviews>): Promise<Reviews | null>;
    create(entityLike: DeepPartial<Reviews>): Promise<Reviews>;
    update(id: string, category: Partial<Reviews>): Promise<import("typeorm").UpdateResult>;
    delete(id: string): Promise<import("typeorm").DeleteResult>;
}
