import { UsersRepository } from '@/features/users/repositories/users.repository';
import { UsersService } from '@/features/users/services/users.service';
import { TokenPayload } from 'google-auth-library';
export declare class GoogleService {
    private usersRepository;
    private usersService;
    constructor(usersRepository: UsersRepository, usersService: UsersService);
    validate(payload: TokenPayload): Promise<import("../../../database/entities/users.entity").Users>;
}
