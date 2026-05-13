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
exports.GetStudentsUseCase = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../infrastructure/prisma/prisma.service");
let GetStudentsUseCase = class GetStudentsUseCase {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async execute(query) {
        const { userId, listId, classroomListId, unitNumber } = query;
        if (classroomListId && unitNumber) {
            const data = await this.prisma.classroomStudent.findMany({
                where: {
                    classroomListId,
                    unitNumber,
                    deletedAt: null,
                    student: {
                        userId,
                        deletedAt: null
                    }
                },
                include: {
                    student: {
                        include: {
                            list: true
                        }
                    }
                }
            });
            return data.map(cs => ({
                id: cs.id,
                name: `${cs.student.firstName} ${cs.student.lastName}`,
                code: cs.student.code,
                birthday: cs.student.birthday,
                status: cs.student.status,
                listName: cs.student.list.name,
                qualification: cs.qualification
            }));
        }
        const whereClause = {
            userId,
            deletedAt: null,
        };
        if (listId)
            whereClause.listId = listId;
        return this.prisma.student.findMany({
            where: whereClause,
            orderBy: [{ lastName: 'asc' }, { firstName: 'asc' }]
        });
    }
};
exports.GetStudentsUseCase = GetStudentsUseCase;
exports.GetStudentsUseCase = GetStudentsUseCase = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GetStudentsUseCase);
//# sourceMappingURL=get-students.use-case.js.map