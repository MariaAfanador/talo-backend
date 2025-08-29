"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pagination = pagination;
exports.paginationRaw = paginationRaw;
const nestjs_typeorm_paginate_1 = require("nestjs-typeorm-paginate");
const typeorm_1 = require("typeorm");
function applySearch(qb, options) {
    const searchableColumns = options.searchableColumns || [];
    if (!options?.search?.length || !searchableColumns?.length)
        return;
    qb.andWhere(new typeorm_1.Brackets((qbWhere) => {
        for (const field of searchableColumns) {
            qbWhere.orWhere(`${field} ILIKE :search`, {
                search: `%${options.search}%`,
            });
        }
    }));
}
function pagination(qb, options) {
    applySearch(qb, options);
    return (0, nestjs_typeorm_paginate_1.paginate)(qb, options);
}
function paginationRaw(qb, options) {
    applySearch(qb, options);
    return (0, nestjs_typeorm_paginate_1.paginateRaw)(qb, options);
}
//# sourceMappingURL=pagination.js.map