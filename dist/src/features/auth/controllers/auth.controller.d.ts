import { AuthService } from '../services/auth.service';
import { IRequestUser } from '../interfaces/auth.interface';
import { JwtService } from '../services/jwt.service';
export declare class AuthController {
    private authService;
    private jwtService;
    constructor(authService: AuthService, jwtService: JwtService);
    local(requestUser: IRequestUser): {
        name?: string | undefined;
        lastName?: string | undefined;
        email: string;
        signupSource: import("../../../shared/enums/users.enum").SignupSource;
        image?: string | undefined;
        intentions?: import("../../../shared/enums/users.enum").Intentions[] | undefined;
        status: import("../../../shared/enums/users.enum").UsersStatus;
        accessToken: string;
        refreshToken: string;
    };
    google(requestUser: IRequestUser): {
        name?: string | undefined;
        lastName?: string | undefined;
        email: string;
        signupSource: import("../../../shared/enums/users.enum").SignupSource;
        image?: string | undefined;
        intentions?: import("../../../shared/enums/users.enum").Intentions[] | undefined;
        status: import("../../../shared/enums/users.enum").UsersStatus;
        accessToken: string;
        refreshToken: string;
    };
    me(requestUser: IRequestUser): {
        name?: string | undefined;
        lastName?: string | undefined;
        email: string;
        signupSource: import("../../../shared/enums/users.enum").SignupSource;
        image?: string | undefined;
        intentions?: import("../../../shared/enums/users.enum").Intentions[] | undefined;
        status: import("../../../shared/enums/users.enum").UsersStatus;
        tokenVersion: number;
    };
    refreshToken(refreshToken: string): Promise<{
        email: string;
        accessToken: string;
        refreshToken: string;
    }>;
}
