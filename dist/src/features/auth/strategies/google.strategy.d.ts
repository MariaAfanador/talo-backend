import { Strategy } from 'passport-custom';
import { ConfigService } from '@nestjs/config';
import { GoogleService } from '../services/google.service';
import { Request } from 'express';
declare const GoogleStrategy_base: new () => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class GoogleStrategy extends GoogleStrategy_base {
    protected configService: ConfigService;
    private googleService;
    private readonly client;
    constructor(configService: ConfigService, googleService: GoogleService);
    verifyIdToken(idToken: string): Promise<import("google-auth-library").TokenPayload | undefined>;
    validate(request: Request): Promise<import("../../../database/entities/users.entity").Users>;
}
export {};
