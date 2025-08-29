"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiQueryFilters = exports.QueryFilters = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const query_filters_dto_1 = require("../dtos/query-filters.dto");
exports.QueryFilters = (0, common_1.createParamDecorator)((data, ctx) => {
    const request = ctx.switchToHttp().getRequest();
    const pagination = request.query;
    return data ? pagination[data] : pagination;
});
const ApiQueryFilters = () => {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiQuery)({
        name: 'queryFilters',
        type: query_filters_dto_1.QueryFiltersDto,
        description: 'Query filters for the list',
    }));
};
exports.ApiQueryFilters = ApiQueryFilters;
//# sourceMappingURL=query-filters.decorator.js.map