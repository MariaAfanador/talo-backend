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
exports.CountriesService = void 0;
const common_1 = require("@nestjs/common");
const countries_repository_1 = require("../repositories/countries.repository");
const countries_exception_1 = require("../exceptions/countries.exception");
let CountriesService = class CountriesService {
    countriesRepository;
    constructor(countriesRepository) {
        this.countriesRepository = countriesRepository;
    }
    find() {
        return this.countriesRepository.find();
    }
    async findById(id) {
        const country = await this.countriesRepository.findById(id);
        if (!country)
            throw new countries_exception_1.CountryNotFoundException();
        return country;
    }
    async create(createCountryDto) {
        const { name } = createCountryDto;
        const country = await this.countriesRepository.findByName(name, {
            name: true,
        });
        if (country)
            throw new countries_exception_1.CountryAlreadyExistsException();
        return this.countriesRepository.create(createCountryDto);
    }
    async update(id, updateCountryDto) {
        const country = await this.countriesRepository.findById(id, { id: true });
        if (!country)
            throw new countries_exception_1.CountryNotFoundException();
        await this.countriesRepository.update(id, updateCountryDto);
    }
    async delete(id) {
        const country = await this.countriesRepository.findById(id, { id: true });
        if (!country)
            throw new countries_exception_1.CountryNotFoundException();
        await this.countriesRepository.delete(id);
    }
};
exports.CountriesService = CountriesService;
exports.CountriesService = CountriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [countries_repository_1.CountriesRepository])
], CountriesService);
//# sourceMappingURL=countries.service.js.map