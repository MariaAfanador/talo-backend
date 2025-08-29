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
exports.CitiesService = void 0;
const common_1 = require("@nestjs/common");
const cities_repository_1 = require("../repositories/cities.repository");
const cities_exception_1 = require("../exceptions/cities.exception");
let CitiesService = class CitiesService {
    citiesRepository;
    constructor(citiesRepository) {
        this.citiesRepository = citiesRepository;
    }
    find() {
        return this.citiesRepository.find();
    }
    async findById(id) {
        const city = await this.citiesRepository.findById(id);
        if (!city)
            throw new cities_exception_1.CityNotFoundException();
        return city;
    }
    async create(createCityDto) {
        const { name } = createCityDto;
        const city = await this.citiesRepository.findByName(name, {
            name: true,
        });
        if (city)
            throw new cities_exception_1.CityAlreadyExistsException();
        return this.citiesRepository.create(createCityDto);
    }
    async update(id, updateCityDto) {
        const city = await this.citiesRepository.findById(id, { id: true });
        if (!city)
            throw new cities_exception_1.CityNotFoundException();
        await this.citiesRepository.update(id, updateCityDto);
    }
    async delete(id) {
        const city = await this.citiesRepository.findById(id, { id: true });
        if (!city)
            throw new cities_exception_1.CityNotFoundException();
        await this.citiesRepository.delete(id);
    }
};
exports.CitiesService = CitiesService;
exports.CitiesService = CitiesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [cities_repository_1.CitiesRepository])
], CitiesService);
//# sourceMappingURL=cities.service.js.map