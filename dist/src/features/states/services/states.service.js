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
exports.StatesService = void 0;
const common_1 = require("@nestjs/common");
const states_repository_1 = require("../repositories/states.repository");
const states_exception_1 = require("../exceptions/states.exception");
let StatesService = class StatesService {
    statesRepository;
    constructor(statesRepository) {
        this.statesRepository = statesRepository;
    }
    find() {
        return this.statesRepository.find();
    }
    async findById(id) {
        const state = await this.statesRepository.findById(id);
        if (!state)
            throw new states_exception_1.StateNotFoundException();
        return state;
    }
    async create(createStateDto) {
        const { name } = createStateDto;
        const state = await this.statesRepository.findByName(name, {
            name: true,
        });
        if (state)
            throw new states_exception_1.StateAlreadyExistsException();
        return this.statesRepository.create(createStateDto);
    }
    async update(id, updateStateDto) {
        const state = await this.statesRepository.findById(id, { id: true });
        if (!state)
            throw new states_exception_1.StateNotFoundException();
        await this.statesRepository.update(id, updateStateDto);
    }
    async delete(id) {
        const state = await this.statesRepository.findById(id, { id: true });
        if (!state)
            throw new states_exception_1.StateNotFoundException();
        await this.statesRepository.delete(id);
    }
};
exports.StatesService = StatesService;
exports.StatesService = StatesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [states_repository_1.StatesRepository])
], StatesService);
//# sourceMappingURL=states.service.js.map