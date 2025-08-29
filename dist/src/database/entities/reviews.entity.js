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
exports.Reviews = void 0;
const entities_enum_1 = require("../../shared/enums/entities.enum");
const typeorm_1 = require("typeorm");
const users_entity_1 = require("./users.entity");
const jobs_entity_1 = require("./jobs.entity");
let Reviews = class Reviews {
    id;
    rating;
    comment;
    reviewer;
    reviewed;
    jobs;
    createdAt;
    updatedAt;
};
exports.Reviews = Reviews;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Reviews.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Reviews.prototype, "rating", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Reviews.prototype, "comment", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => users_entity_1.Users, (users) => users.writtenReviews),
    (0, typeorm_1.JoinColumn)({ name: 'reviewer_id' }),
    __metadata("design:type", users_entity_1.Users)
], Reviews.prototype, "reviewer", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => users_entity_1.Users, (users) => users.receivedReviews),
    (0, typeorm_1.JoinColumn)({ name: 'reviewed_id' }),
    __metadata("design:type", users_entity_1.Users)
], Reviews.prototype, "reviewed", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => jobs_entity_1.Jobs, (jobs) => jobs.reviews),
    (0, typeorm_1.JoinColumn)({ name: 'jobs_id' }),
    __metadata("design:type", jobs_entity_1.Jobs)
], Reviews.prototype, "jobs", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Reviews.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Reviews.prototype, "updatedAt", void 0);
exports.Reviews = Reviews = __decorate([
    (0, typeorm_1.Entity)({ name: entities_enum_1.Entities.REVIEWS })
], Reviews);
//# sourceMappingURL=reviews.entity.js.map