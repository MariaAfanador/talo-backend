import { ReviewsRepository } from '../repositories/reviews.repository';
import { CreateReviewDto } from '../dtos/request/create-review.dto';
import { UpdateReviewDto } from '../dtos/request/update-review.dto';
export declare class ReviewsService {
    private readonly reviewsRepository;
    constructor(reviewsRepository: ReviewsRepository);
    find(): Promise<import("../../../database/entities/reviews.entity").Reviews[]>;
    findById(id: string): Promise<import("../../../database/entities/reviews.entity").Reviews>;
    create(createReviewDto: CreateReviewDto): Promise<import("../../../database/entities/reviews.entity").Reviews>;
    update(id: string, updateReviewDto: UpdateReviewDto): Promise<void>;
    delete(id: string): Promise<void>;
}
