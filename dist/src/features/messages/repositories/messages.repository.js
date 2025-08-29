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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessagesRepository = void 0;
const messages_entity_1 = require("../../../database/entities/messages.entity");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
let MessagesRepository = class MessagesRepository {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    find(order = { createdAt: 'DESC' }) {
        return this.repository.find({ order });
    }
    findById(id, select) {
        return this.repository.findOne({ where: { id }, select });
    }
    findByContent(content, select) {
        return this.repository.findOne({
            where: { content },
            select,
        });
    }
    create(entityLike) {
        const category = this.repository.create(entityLike);
        return this.repository.save(category);
    }
    update(id, category) {
        return this.repository.update(id, category);
    }
    delete(id) {
        return this.repository.delete(id);
    }
};
exports.MessagesRepository = MessagesRepository;
exports.MessagesRepository = MessagesRepository = __decorate([
    __param(0, (0, typeorm_1.InjectRepository)(messages_entity_1.Messages)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], MessagesRepository);
//# sourceMappingURL=messages.repository.js.map