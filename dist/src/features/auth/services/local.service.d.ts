import { UsersRepository } from '@/features/users/repositories/users.repository';
export declare class LocalService {
    private usersRepository;
    constructor(usersRepository: UsersRepository);
    validate(email: string, password: string): Promise<import("../../../database/entities/users.entity").Users>;
}
