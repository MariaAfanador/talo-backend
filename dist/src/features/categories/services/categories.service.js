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
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const categories_repository_1 = require("../repositories/categories.repository");
const categories_exception_1 = require("../exceptions/categories.exception");
let CategoriesService = class CategoriesService {
    categoriesRepository;
    constructor(categoriesRepository) {
        this.categoriesRepository = categoriesRepository;
    }
    find(paginationQueryDto) {
        return this.categoriesRepository.find(paginationQueryDto);
    }
    async findById(id) {
        const category = await this.categoriesRepository.findById(id);
        if (!category)
            throw new categories_exception_1.CategoryNotFoundException();
        return category;
    }
    async create(createCategoryDto) {
        const { name } = createCategoryDto;
        const category = await this.categoriesRepository.findByName(name, {
            name: true,
        });
        if (category)
            throw new categories_exception_1.CategoryAlreadyExistsException();
        return this.categoriesRepository.create(createCategoryDto);
    }
    async update(id, updateCategoryDto) {
        const category = await this.categoriesRepository.findById(id, { id: true });
        if (!category)
            throw new categories_exception_1.CategoryNotFoundException();
        await this.categoriesRepository.update(id, updateCategoryDto);
    }
    async delete(id) {
        const category = await this.categoriesRepository.findById(id, { id: true });
        if (!category)
            throw new categories_exception_1.CategoryNotFoundException();
        await this.categoriesRepository.delete(id);
    }
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [categories_repository_1.CategoriesRepository])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map