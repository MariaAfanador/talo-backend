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
exports.JobsService = void 0;
const common_1 = require("@nestjs/common");
const jobs_repository_1 = require("../repositories/jobs.repository");
const jobs_exception_1 = require("../exceptions/jobs.exception");
let JobsService = class JobsService {
    jobsRepository;
    constructor(jobsRepository) {
        this.jobsRepository = jobsRepository;
    }
    find() {
        return this.jobsRepository.find();
    }
    async findById(id) {
        const job = await this.jobsRepository.findById(id);
        if (!job)
            throw new jobs_exception_1.JobNotFoundException();
        return job;
    }
    async create(createJobDto) {
        const { title } = createJobDto;
        const job = await this.jobsRepository.findByTitle(title, {
            title: true,
        });
        if (job)
            throw new jobs_exception_1.JobAlreadyExistsException();
        return this.jobsRepository.create(createJobDto);
    }
    async update(id, updateJobDto) {
        const job = await this.jobsRepository.findById(id, { id: true });
        if (!job)
            throw new jobs_exception_1.JobNotFoundException();
        await this.jobsRepository.update(id, updateJobDto);
    }
    async delete(id) {
        const job = await this.jobsRepository.findById(id, { id: true });
        if (!job)
            throw new jobs_exception_1.JobNotFoundException();
        await this.jobsRepository.delete(id);
    }
};
exports.JobsService = JobsService;
exports.JobsService = JobsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jobs_repository_1.JobsRepository])
], JobsService);
//# sourceMappingURL=jobs.service.js.map