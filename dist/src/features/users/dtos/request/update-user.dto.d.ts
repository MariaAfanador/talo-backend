import { CreateUserDto } from './create-user.dto';
import { Gender, Intentions } from '@/shared/enums/users.enum';
declare const UpdateUserDto_base: import("@nestjs/common").Type<Partial<CreateUserDto>>;
export declare class UpdateUserDto extends UpdateUserDto_base {
    phone?: string;
    birthDate?: Date;
    gender?: Gender;
    bio?: string;
    country?: string;
    city?: string;
    state?: string;
    neighborhood?: string;
    intentions?: Intentions[];
    image?: string;
    identityDocument?: string;
    isEnabled?: boolean;
    isBlocked?: boolean;
    isDeleted?: boolean;
    isAdmin?: boolean;
}
export {};
