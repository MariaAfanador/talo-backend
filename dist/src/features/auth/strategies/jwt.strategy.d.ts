import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { IJwtPayload } from '../interfaces/auth.interface';
import { JwtService } from '../services/jwt.service';
declare const JwtStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class JwtStrategy extends JwtStrategy_base {
    protected configService: ConfigService;
    private jwtService;
    constructor(configService: ConfigService, jwtService: JwtService);
    validate(jwtPayload: IJwtPayload): Promise<import("../../../database/entities/users.entity").Users>;
}
export {};
