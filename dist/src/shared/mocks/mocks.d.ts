import { IRequestUser } from '@/features/auth/interfaces/auth.interface';
import { Intentions, SignupSource } from '../enums/users.enum';
export declare const mockId = "24sd4f3a-2c4b-4e5b-b8f1-0a2c3d4f5e6g";
export declare const mockEmail = "ws@mail.com";
export declare const mockTokenVersion = 0;
export declare const mockAccessToken = "mockAccessToken";
export declare const mockRefreshToken = "mockRefreshToken";
export declare const mockIntentions: Intentions[];
export declare const mockSignupSource = SignupSource.LOCAL;
export declare const mockRequestUser: Partial<IRequestUser>;
export declare const mockSignInResponse: {
    email: string;
    accessToken: string;
    refreshToken: string;
    signupSource: SignupSource;
};
