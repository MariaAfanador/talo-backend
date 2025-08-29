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
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("../services/users.service");
const create_user_dto_1 = require("../dtos/request/create-user.dto");
const update_user_dto_1 = require("../dtos/request/update-user.dto");
const swagger_1 = require("@nestjs/swagger");
const pagination_decorator_1 = require("../../../shared/pagination/pagination.decorator");
const pagination_dto_1 = require("../../../shared/pagination/pagination.dto");
const query_filters_decorator_1 = require("../../../shared/decorators/query-filters.decorator");
const query_filters_dto_1 = require("../../../shared/dtos/query-filters.dto");
let UsersController = class UsersController {
    usersService;
    constructor(usersService) {
        this.usersService = usersService;
    }
    find(paginationQueryDto) {
        return this.usersService.find(paginationQueryDto);
    }
    getByCategories(paginationQueryDto, queryFiltersDto) {
        return this.usersService.getByCategories(paginationQueryDto, queryFiltersDto);
    }
    findById(id) {
        return this.usersService.findById(id);
    }
    create(createUserDto) {
        return this.usersService.create(createUserDto);
    }
    update(id, updateUserDto) {
        return this.usersService.update(id, updateUserDto);
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, pagination_decorator_1.ApiPaginationQuery)(),
    (0, common_1.Get)(),
    __param(0, (0, pagination_decorator_1.PaginationQuery)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pagination_dto_1.PaginationQueryDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "find", null);
__decorate([
    (0, query_filters_decorator_1.ApiQueryFilters)(),
    (0, pagination_decorator_1.ApiPaginationQuery)(),
    (0, common_1.Get)('get-by-categories'),
    __param(0, (0, pagination_decorator_1.PaginationQuery)()),
    __param(1, (0, query_filters_decorator_1.QueryFilters)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pagination_dto_1.PaginationQueryDto,
        query_filters_dto_1.QueryFiltersDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "getByCategories", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "findById", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_dto_1.CreateUserDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseUUIDPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_user_dto_1.UpdateUserDto]),
    __metadata("design:returntype", void 0)
], UsersController.prototype, "update", null);
exports.UsersController = UsersController = __decorate([
    (0, swagger_1.ApiTags)('Users'),
    (0, common_1.Controller)('users'),
    __metadata("design:paramtypes", [users_service_1.UsersService])
], UsersController);
//# sourceMappingURL=users.controller.js.map