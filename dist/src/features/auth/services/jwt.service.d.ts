import { UsersRepository } from '@/features/users/repositories/users.repository';
import { IJwtPayload } from '../interfaces/auth.interface';
import { JwtProvider } from '../providers/jwt-provider/jwt-provider';
export declare class JwtService {
    private usersRepository;
    private jwtProvider;
    constructor(usersRepository: UsersRepository, jwtProvider: JwtProvider);
    validate(jwtPayload: IJwtPayload): Promise<import("../../../database/entities/users.entity").Users>;
    refreshToken(refreshToken: string): Promise<{
        email: string;
        accessToken: string;
        refreshToken: string;
    }>;
}
