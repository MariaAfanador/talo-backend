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
exports.Jobs = void 0;
const typeorm_1 = require("typeorm");
const entities_enum_1 = require("../../shared/enums/entities.enum");
const categories_entity_1 = require("./categories.entity");
const users_entity_1 = require("./users.entity");
const jobs_enum_1 = require("../../shared/enums/jobs.enum");
const reviews_entity_1 = require("./reviews.entity");
const cities_entity_1 = require("./cities.entity");
let Jobs = class Jobs {
    id;
    title;
    description;
    price;
    status;
    location;
    isRemote;
    users;
    cities;
    categories;
    reviews;
    createdAt;
    updatedAt;
};
exports.Jobs = Jobs;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Jobs.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 200, unique: true }),
    __metadata("design:type", String)
], Jobs.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Jobs.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Jobs.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 200, default: jobs_enum_1.JobsStatus.ENABLED }),
    __metadata("design:type", String)
], Jobs.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 200 }),
    __metadata("design:type", String)
], Jobs.prototype, "location", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_remote', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Jobs.prototype, "isRemote", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => users_entity_1.Users, (users) => users.jobs),
    (0, typeorm_1.JoinColumn)({ name: 'users_id' }),
    __metadata("design:type", users_entity_1.Users)
], Jobs.prototype, "users", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cities_entity_1.Cities, (cities) => cities.jobs),
    (0, typeorm_1.JoinColumn)({ name: 'cities_id' }),
    __metadata("design:type", cities_entity_1.Cities)
], Jobs.prototype, "cities", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => categories_entity_1.Categories, (categories) => categories.jobs),
    (0, typeorm_1.JoinTable)({
        name: entities_enum_1.Entities.JOBS_CATEGORIES,
        joinColumn: { name: 'jobs_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'categories_id', referencedColumnName: 'id' },
    }),
    __metadata("design:type", Array)
], Jobs.prototype, "categories", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => reviews_entity_1.Reviews, (reviews) => reviews.jobs),
    __metadata("design:type", Array)
], Jobs.prototype, "reviews", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Jobs.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Jobs.prototype, "updatedAt", void 0);
exports.Jobs = Jobs = __decorate([
    (0, typeorm_1.Entity)({ name: entities_enum_1.Entities.JOBS })
], Jobs);
//# sourceMappingURL=jobs.entity.js.map