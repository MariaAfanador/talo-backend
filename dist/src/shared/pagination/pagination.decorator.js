"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiPaginationQuery = exports.PaginationQuery = void 0;
const common_1 = require("@nestjs/common");
const pagination_dto_1 = require("./pagination.dto");
const swagger_1 = require("@nestjs/swagger");
exports.PaginationQuery = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const pagination = request.query;
    return data ? pagination[data] : pagination;
});
const ApiPaginationQuery = () => {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiQuery)({
        name: 'pagination',
        type: pagination_dto_1.PaginationQueryDto,
        description: 'Pagination options for the list',
    }));
};
exports.ApiPaginationQuery = ApiPaginationQuery;
//# sourceMappingURL=pagination.decorator.js.map