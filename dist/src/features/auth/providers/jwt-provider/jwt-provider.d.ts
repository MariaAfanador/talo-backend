import { IJwtPayload } from '@/features/auth/interfaces/auth.interface';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
export declare class JwtProvider {
    private jwtService;
    private configService;
    constructor(jwtService: JwtService, configService: ConfigService);
    generateTokens(id: string, tokenVersion: number): {
        accessToken: string;
        refreshToken: string;
    };
    verifyRefreshToken(refreshToken: string): IJwtPayload;
}
