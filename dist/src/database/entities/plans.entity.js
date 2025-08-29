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
exports.Plans = void 0;
const typeorm_1 = require("typeorm");
const entities_enum_1 = require("../../shared/enums/entities.enum");
const subscriptions_entity_1 = require("./subscriptions.entity");
let Plans = class Plans {
    id;
    name;
    description;
    price;
    image;
    durationDays;
    subscriptions;
    createdAt;
    updatedAt;
};
exports.Plans = Plans;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Plans.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100, unique: true }),
    __metadata("design:type", String)
], Plans.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Plans.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Plans.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Plans.prototype, "image", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'duration_days', type: 'int', default: 30 }),
    __metadata("design:type", Number)
], Plans.prototype, "durationDays", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => subscriptions_entity_1.Subscriptions, (subscriptions) => subscriptions.plans),
    __metadata("design:type", Array)
], Plans.prototype, "subscriptions", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Plans.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Plans.prototype, "updatedAt", void 0);
exports.Plans = Plans = __decorate([
    (0, typeorm_1.Entity)({ name: entities_enum_1.Entities.Plans })
], Plans);
//# sourceMappingURL=plans.entity.js.map