import { Users } from './users.entity';
import { Jobs } from './jobs.entity';
export declare class Reviews {
    id: string;
    rating: number;
    comment?: string;
    reviewer: Users;
    reviewed: Users;
    jobs: Jobs;
    createdAt: Date;
    updatedAt: Date;
}
