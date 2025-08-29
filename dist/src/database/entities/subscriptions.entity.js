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
exports.Subscriptions = void 0;
const typeorm_1 = require("typeorm");
const entities_enum_1 = require("../../shared/enums/entities.enum");
const users_entity_1 = require("./users.entity");
const plans_entity_1 = require("./plans.entity");
let Subscriptions = class Subscriptions {
    id;
    users;
    plans;
    startDate;
    endDate;
    createdAt;
    updatedAt;
};
exports.Subscriptions = Subscriptions;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Subscriptions.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => users_entity_1.Users, (users) => users.subscriptions),
    (0, typeorm_1.JoinColumn)({ name: 'users_id' }),
    __metadata("design:type", users_entity_1.Users)
], Subscriptions.prototype, "users", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => plans_entity_1.Plans, (plans) => plans.subscriptions),
    (0, typeorm_1.JoinColumn)({ name: 'plans_id' }),
    __metadata("design:type", plans_entity_1.Plans)
], Subscriptions.prototype, "plans", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'start_date', type: 'timestamp' }),
    __metadata("design:type", Date)
], Subscriptions.prototype, "startDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'end_date', type: 'timestamp' }),
    __metadata("design:type", Date)
], Subscriptions.prototype, "endDate", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Subscriptions.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Subscriptions.prototype, "updatedAt", void 0);
exports.Subscriptions = Subscriptions = __decorate([
    (0, typeorm_1.Entity)({ name: entities_enum_1.Entities.SUBSCRIPTIONS })
], Subscriptions);
//# sourceMappingURL=subscriptions.entity.js.map