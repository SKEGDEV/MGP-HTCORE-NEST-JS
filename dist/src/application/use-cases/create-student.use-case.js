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
exports.CreateStudentUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infrastructure/prisma/prisma.service");
const business_error_1 = require("../../domain/errors/business.error");
let CreateStudentUseCase = class CreateStudentUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(userId, dto) {
        const list = await this.prisma.studentList.findUnique({
            where: { id: dto.listId, deletedAt: null }
        });
        if (!list)
            throw new business_error_1.RecordNotFoundException();
        if (list.userId !== userId)
            throw new business_error_1.UnauthorizedAccessError();
        return this.prisma.student.create({
            data: {
                userId,
                listId: dto.listId,
                firstName: dto.firstName,
                lastName: dto.lastName,
                code: dto.code,
                birthday: dto.birthday,
                motherNumber: dto.motherNumber,
                fatherNumber: dto.fatherNumber,
                phoneNumber: dto.phoneNumber,
            }
        });
    }
};
exports.CreateStudentUseCase = CreateStudentUseCase;
exports.CreateStudentUseCase = CreateStudentUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CreateStudentUseCase);
//# sourceMappingURL=create-student.use-case.js.map