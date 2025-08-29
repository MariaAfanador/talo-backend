import { Users } from './users.entity';
export declare class Messages {
    id: string;
    content: string;
    isRead: boolean;
    sender: Users;
    receiver: Users;
    createdAt: Date;
    updatedAt: Date;
}
