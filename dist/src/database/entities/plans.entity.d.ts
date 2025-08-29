import { Subscriptions } from './subscriptions.entity';
export declare class Plans {
    id: string;
    name: string;
    description: string;
    price: number;
    image?: string;
    durationDays: number;
    subscriptions: Subscriptions[];
    createdAt: Date;
    updatedAt: Date;
}
