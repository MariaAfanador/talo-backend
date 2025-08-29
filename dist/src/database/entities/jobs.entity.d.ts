import { Categories } from './categories.entity';
import { Users } from './users.entity';
import { JobsStatus } from '@/shared/enums/jobs.enum';
import { Reviews } from './reviews.entity';
import { Cities } from './cities.entity';
export declare class Jobs {
    id: string;
    title: string;
    description: string;
    price: number;
    status: JobsStatus;
    location: string;
    isRemote: boolean;
    users: Users;
    cities?: Cities;
    categories: Categories[];
    reviews: Reviews[];
    createdAt: Date;
    updatedAt: Date;
}
