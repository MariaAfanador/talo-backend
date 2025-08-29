import { Jobs } from './jobs.entity';
import { Users } from './users.entity';
export declare class Categories {
    id: string;
    name: string;
    users: Users[];
    jobs: Jobs[];
    createdAt: Date;
    updatedAt: Date;
}
