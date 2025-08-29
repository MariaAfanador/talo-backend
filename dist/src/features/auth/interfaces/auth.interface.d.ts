import { Users } from '@/database/entities/users.entity';
import { SELECT_AUTH_USER } from '@/shared/constants/selects.constant';
export interface IJwtPayload {
    iat: number;
    exp: number;
    id: string;
    tokenVersion: number;
}
export type IRequestUser = Pick<Users, keyof typeof SELECT_AUTH_USER>;
