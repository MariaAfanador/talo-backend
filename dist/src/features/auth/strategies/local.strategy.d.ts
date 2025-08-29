import { Strategy } from 'passport-local';
import { LocalService } from '../services/local.service';
declare const LocalStrategy_base: new (...args: [] | [options: import("passport-local").IStrategyOptionsWithRequest] | [options: import("passport-local").IStrategyOptions]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class LocalStrategy extends LocalStrategy_base {
    private localService;
    constructor(localService: LocalService);
    validate(email: string, password: string): Promise<import("../../../database/entities/users.entity").Users>;
}
export {};
