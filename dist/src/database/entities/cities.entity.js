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
exports.Cities = void 0;
const typeorm_1 = require("typeorm");
const entities_enum_1 = require("../../shared/enums/entities.enum");
const states_entity_1 = require("./states.entity");
const users_entity_1 = require("./users.entity");
const jobs_entity_1 = require("./jobs.entity");
let Cities = class Cities {
    id;
    name;
    states;
    users;
    jobs;
    createdAt;
    updatedAt;
};
exports.Cities = Cities;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Cities.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, unique: true }),
    __metadata("design:type", String)
], Cities.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => states_entity_1.States, (states) => states.cities),
    (0, typeorm_1.JoinColumn)({ name: 'states_id' }),
    __metadata("design:type", states_entity_1.States)
], Cities.prototype, "states", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => users_entity_1.Users, (users) => users.cities),
    __metadata("design:type", Array)
], Cities.prototype, "users", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => jobs_entity_1.Jobs, (jobs) => jobs.cities),
    __metadata("design:type", Array)
], Cities.prototype, "jobs", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Cities.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Cities.prototype, "updatedAt", void 0);
exports.Cities = Cities = __decorate([
    (0, typeorm_1.Entity)({ name: entities_enum_1.Entities.CITIES })
], Cities);
//# sourceMappingURL=cities.entity.js.map