import { SignupSource } from '@/shared/enums/users.enum';
export declare class CreateUserDto {
    name: string;
    lastName: string;
    email: string;
    password?: string;
    signupSource: SignupSource;
    image?: string;
}
