import { Injectable } from '@nestjs/common';
import { ReviewsRepository } from '../repositories/reviews.repository';
import { CreateReviewDto } from '../dtos/request/create-review.dto';
import { UpdateReviewDto } from '../dtos/request/update-review.dto';
import {
  ReviewNotFoundException,
  ReviewAlreadyExistsException,
} from '../exceptions/reviews.exception';

@Injectable()
export class ReviewsService {
  constructor(private readonly reviewsRepository: ReviewsRepository) {}

  find() {
    return this.reviewsRepository.find();
  }

  async findById(id: string) {
    const review = await this.reviewsRepository.findById(id);
    if (!review) throw new ReviewNotFoundException();
    return review;
  }

  async create(createReviewDto: CreateReviewDto) {
    const { comment } = createReviewDto;
    const review = await this.reviewsRepository.findByComment(comment, {
      comment: true,
    });
    if (review) throw new ReviewAlreadyExistsException();
    return this.reviewsRepository.create(createReviewDto);
  }

  async update(id: string, updateReviewDto: UpdateReviewDto) {
    const review = await this.reviewsRepository.findById(id, { id: true });
    if (!review) throw new ReviewNotFoundException();
    await this.reviewsRepository.update(id, updateReviewDto);
  }

  async delete(id: string) {
    const review = await this.reviewsRepository.findById(id, { id: true });
    if (!review) throw new ReviewNotFoundException();
    await this.reviewsRepository.delete(id);
  }
}
