import { JwtProvider } from '../providers/jwt-provider/jwt-provider';
import { IRequestUser } from '../interfaces/auth.interface';
export declare class AuthService {
    private jwtProvider;
    constructor(jwtProvider: JwtProvider);
    signIn(requestUser: IRequestUser): {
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
    me({ id, ...rest }: IRequestUser): {
        name?: string | undefined;
        lastName?: string | undefined;
        email: string;
        signupSource: import("../../../shared/enums/users.enum").SignupSource;
        image?: string | undefined;
        intentions?: import("../../../shared/enums/users.enum").Intentions[] | undefined;
        status: import("../../../shared/enums/users.enum").UsersStatus;
        tokenVersion: number;
    };
}
