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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersRepository = void 0;
const users_entity_1 = require("../../../database/entities/users.entity");
const users_enum_1 = require("../../../shared/enums/users.enum");
const pagination_1 = require("../../../shared/pagination/pagination");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
let UsersRepository = class UsersRepository {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    find(paginationQueryDto) {
        const queryBuilder = this.repository.createQueryBuilder('users');
        return (0, pagination_1.pagination)(queryBuilder, {
            ...paginationQueryDto,
            searchableColumns: ['name'],
        });
    }
    getByCategories(paginationQueryDto, queryFiltersDto) {
        const queryBuilder = this.repository
            .createQueryBuilder('users')
            .innerJoin('users.cities', 'cities')
            .innerJoin('users.categories', 'categories')
            .select([
            'users.id',
            'users.name',
            'users.lastName',
            'users.image',
            'users.profession',
            'cities.id',
            'cities.name',
            'categories.id',
            'categories.name',
        ])
            .andWhere('users.status = :status', { status: users_enum_1.UsersStatus.ENABLED })
            .andWhere('users.isAdmin = :isAdmin', { isAdmin: false })
            .andWhere('users.profession IS NOT NULL');
        if (queryFiltersDto.cityId) {
            queryBuilder.andWhere('cities.id = :cityId', {
                cityId: queryFiltersDto.cityId,
            });
        }
        if (queryFiltersDto.categoryId) {
            queryBuilder.andWhere('categories.id = :categoryId', {
                categoryId: queryFiltersDto.categoryId,
            });
        }
        return (0, pagination_1.pagination)(queryBuilder, {
            ...paginationQueryDto,
            searchableColumns: ['users.profession'],
        });
    }
    findOne(options) {
        return this.repository.findOne(options);
    }
    findById(id, select) {
        return this.repository.findOne({ where: { id }, select });
    }
    findByEmail(email, select) {
        return this.repository.findOne({
            where: { email: email.toLowerCase().trim() },
            select,
        });
    }
    create(entityLike) {
        const user = this.repository.create(entityLike);
        return this.repository.save(user);
    }
    update(id, user) {
        return this.repository.update(id, user);
    }
    incrementTokenVersion(id) {
        return this.repository.increment({ id }, 'tokenVersion', 1);
    }
};
exports.UsersRepository = UsersRepository;
exports.UsersRepository = UsersRepository = __decorate([
    __param(0, (0, typeorm_1.InjectRepository)(users_entity_1.Users)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersRepository);
//# sourceMappingURL=users.repository.js.map