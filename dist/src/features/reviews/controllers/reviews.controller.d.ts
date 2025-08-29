import { ReviewsService } from '../services/reviews.service';
import { CreateReviewDto } from '../dtos/request/create-review.dto';
import { UpdateReviewDto } from '../dtos/request/update-review.dto';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    find(): Promise<import("../../../database/entities/reviews.entity").Reviews[]>;
    findById(id: string): Promise<import("../../../database/entities/reviews.entity").Reviews>;
    create(createReviewDto: CreateReviewDto): Promise<import("../../../database/entities/reviews.entity").Reviews>;
    update(id: string, updateReviewDto: UpdateReviewDto): Promise<void>;
    delete(id: string): Promise<void>;
}
