import { Users } from './users.entity';
import { Plans } from './plans.entity';
export declare class Subscriptions {
    id: string;
    users: Users;
    plans: Plans;
    startDate: Date;
    endDate: Date;
    createdAt: Date;
    updatedAt: Date;
}
