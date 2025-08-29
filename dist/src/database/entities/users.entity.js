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
exports.Users = void 0;
const entities_enum_1 = require("../../shared/enums/entities.enum");
const class_transformer_1 = require("class-transformer");
const bcryptjs_1 = require("bcryptjs");
const typeorm_1 = require("typeorm");
const jobs_entity_1 = require("./jobs.entity");
const users_enum_1 = require("../../shared/enums/users.enum");
const messages_entity_1 = require("./messages.entity");
const reviews_entity_1 = require("./reviews.entity");
const categories_entity_1 = require("./categories.entity");
const cities_entity_1 = require("./cities.entity");
const subscriptions_entity_1 = require("./subscriptions.entity");
let Users = class Users {
    id;
    name;
    lastName;
    email;
    signupSource;
    tokenVersion;
    phone;
    birthDate;
    gender;
    bio;
    profession;
    cities;
    neighborhood;
    municipality;
    password;
    intentions;
    image;
    identityDocument;
    status;
    isAdmin;
    jobs;
    sentMessages;
    receivedMessages;
    writtenReviews;
    receivedReviews;
    subscriptions;
    categories;
    createdAt;
    updatedAt;
    async hashPassword() {
        if (!this.password)
            return;
        this.password = await (0, bcryptjs_1.hash)(this.password, 10);
    }
    normalizeEmail() {
        if (!this.email)
            return;
        const email = this.email.toLowerCase().trim();
        if (this.email !== email)
            this.email = email;
    }
};
exports.Users = Users;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Users.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 200, nullable: true }),
    __metadata("design:type", String)
], Users.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'last_name', type: 'varchar', length: 200, nullable: true }),
    __metadata("design:type", String)
], Users.prototype, "lastName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 320, unique: true }),
    __metadata("design:type", String)
], Users.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'signup_source', type: 'varchar', length: 50 }),
    __metadata("design:type", String)
], Users.prototype, "signupSource", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'token_version', type: 'int', default: 0 }),
    __metadata("design:type", Number)
], Users.prototype, "tokenVersion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Users.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'birth_date', type: 'date', nullable: true }),
    __metadata("design:type", Date)
], Users.prototype, "birthDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 10, nullable: true }),
    __metadata("design:type", String)
], Users.prototype, "gender", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Users.prototype, "bio", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Users.prototype, "profession", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cities_entity_1.Cities, (cities) => cities.users),
    (0, typeorm_1.JoinColumn)({ name: 'cities_id' }),
    __metadata("design:type", cities_entity_1.Cities)
], Users.prototype, "cities", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Users.prototype, "neighborhood", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Users.prototype, "municipality", void 0);
__decorate([
    (0, class_transformer_1.Exclude)(),
    (0, typeorm_1.Column)({ type: 'text', nullable: true, select: false }),
    __metadata("design:type", String)
], Users.prototype, "password", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', array: true, nullable: true }),
    __metadata("design:type", Array)
], Users.prototype, "intentions", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Users.prototype, "image", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'identity_document', type: 'text', nullable: true }),
    __metadata("design:type", String)
], Users.prototype, "identityDocument", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 200, default: users_enum_1.UsersStatus.ENABLED }),
    __metadata("design:type", String)
], Users.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'is_admin', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Users.prototype, "isAdmin", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => jobs_entity_1.Jobs, (jobs) => jobs.users),
    __metadata("design:type", Array)
], Users.prototype, "jobs", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => messages_entity_1.Messages, (messages) => messages.sender),
    __metadata("design:type", Array)
], Users.prototype, "sentMessages", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => messages_entity_1.Messages, (messages) => messages.receiver),
    __metadata("design:type", Array)
], Users.prototype, "receivedMessages", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => reviews_entity_1.Reviews, (reviews) => reviews.reviewer),
    __metadata("design:type", Array)
], Users.prototype, "writtenReviews", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => reviews_entity_1.Reviews, (reviews) => reviews.reviewed),
    __metadata("design:type", Array)
], Users.prototype, "receivedReviews", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => subscriptions_entity_1.Subscriptions, (subscriptions) => subscriptions.users),
    __metadata("design:type", Array)
], Users.prototype, "subscriptions", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => categories_entity_1.Categories, (categories) => categories.users),
    (0, typeorm_1.JoinTable)({
        name: entities_enum_1.Entities.USERS_CATEGORIES,
        joinColumn: { name: 'users_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'categories_id', referencedColumnName: 'id' },
    }),
    __metadata("design:type", Array)
], Users.prototype, "categories", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], Users.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], Users.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], Users.prototype, "hashPassword", null);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    (0, typeorm_1.BeforeUpdate)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Users.prototype, "normalizeEmail", null);
exports.Users = Users = __decorate([
    (0, typeorm_1.Entity)({ name: entities_enum_1.Entities.USERS })
], Users);
//# sourceMappingURL=users.entity.js.map