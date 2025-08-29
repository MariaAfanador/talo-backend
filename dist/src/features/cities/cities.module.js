"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CitiesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const cities_entity_1 = require("../../database/entities/cities.entity");
const cities_repository_1 = require("./repositories/cities.repository");
const cities_service_1 = require("./services/cities.service");
const cities_controller_1 = require("./controllers/cities.controller");
let CitiesModule = class CitiesModule {
};
exports.CitiesModule = CitiesModule;
exports.CitiesModule = CitiesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([cities_entity_1.Cities])],
        controllers: [cities_controller_1.CitiesController],
        providers: [cities_service_1.CitiesService, cities_repository_1.CitiesRepository],
        exports: [cities_service_1.CitiesService, cities_repository_1.CitiesRepository],
    })
], CitiesModule);
//# sourceMappingURL=cities.module.js.map