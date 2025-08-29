import { States } from './states.entity';
import { Users } from './users.entity';
import { Jobs } from './jobs.entity';
export declare class Cities {
    id: string;
    name: string;
    states: States;
    users: Users[];
    jobs: Jobs[];
    createdAt: Date;
    updatedAt: Date;
}
