"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const users_repository_1 = require("../repositories/users.repository");
const users_exception_1 = require("../exceptions/users.exception");
let UsersService = class UsersService {
    usersRepository;
    constructor(usersRepository) {
        this.usersRepository = usersRepository;
    }
    find(paginationQueryDto) {
        return this.usersRepository.find(paginationQueryDto);
    }
    getByCategories(paginationQueryDto, queryFiltersDto) {
        return this.usersRepository.getByCategories(paginationQueryDto, queryFiltersDto);
    }
    async findById(id) {
        const user = await this.usersRepository.findById(id);
        if (!user)
            throw new users_exception_1.UserNotFoundException();
        return user;
    }
    async create(createUserDto) {
        const { email } = createUserDto;
        const user = await this.usersRepository.findByEmail(email, { email: true });
        if (user)
            throw new users_exception_1.UserAlreadyExistsException();
        return this.usersRepository.create(createUserDto);
    }
    async update(id, updateUserDto) {
        const user = await this.usersRepository.findById(id, { id: true });
        if (!user)
            throw new users_exception_1.UserNotFoundException();
        await this.usersRepository.update(id, updateUserDto);
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_repository_1.UsersRepository])
], UsersService);
//# sourceMappingURL=users.service.js.map