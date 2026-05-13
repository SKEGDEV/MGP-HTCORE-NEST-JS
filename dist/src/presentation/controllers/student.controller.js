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
exports.StudentController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_student_use_case_1 = require("../../application/use-cases/create-student.use-case");
const create_student_with_enrollment_use_case_1 = require("../../application/use-cases/create-student-with-enrollment.use-case");
const update_student_use_case_1 = require("../../application/use-cases/update-student.use-case");
const bulk_create_students_use_case_1 = require("../../application/use-cases/bulk-create-students.use-case");
const get_students_use_case_1 = require("../../application/use-cases/get-students.use-case");
const student_dto_1 = require("../dtos/student.dto");
let StudentController = class StudentController {
    createStudentUseCase;
    createStudentWithEnrollmentUseCase;
    updateStudentUseCase;
    bulkCreateStudentsUseCase;
    getStudentsUseCase;
    constructor(createStudentUseCase, createStudentWithEnrollmentUseCase, updateStudentUseCase, bulkCreateStudentsUseCase, getStudentsUseCase) {
        this.createStudentUseCase = createStudentUseCase;
        this.createStudentWithEnrollmentUseCase = createStudentWithEnrollmentUseCase;
        this.updateStudentUseCase = updateStudentUseCase;
        this.bulkCreateStudentsUseCase = bulkCreateStudentsUseCase;
        this.getStudentsUseCase = getStudentsUseCase;
    }
    async createStudent(userId, dto) {
        return this.createStudentUseCase.execute(userId, dto);
    }
    async createStudentWithEnrollment(userId, dto) {
        return this.createStudentWithEnrollmentUseCase.execute(userId, dto);
    }
    async bulkCreateStudents(userId, dto) {
        return this.bulkCreateStudentsUseCase.execute(userId, dto);
    }
    async updateStudent(userId, id, dto) {
        return this.updateStudentUseCase.execute(userId, id, dto);
    }
    async getStudents(userId, listId, classroomListId, unitNumber) {
        return this.getStudentsUseCase.execute({
            userId,
            listId: listId ? parseInt(listId, 10) : undefined,
            classroomListId: classroomListId ? parseInt(classroomListId, 10) : undefined,
            unitNumber: unitNumber ? parseInt(unitNumber, 10) : undefined,
        });
    }
};
exports.StudentController = StudentController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(201),
    (0, swagger_1.ApiOperation)({ summary: 'Crear un estudiante (sin matriculación automática a clases)' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, student_dto_1.CreateStudentDto]),
    __metadata("design:returntype", Promise)
], StudentController.prototype, "createStudent", null);
__decorate([
    (0, common_1.Post)('with-enrollment'),
    (0, common_1.HttpCode)(201),
    (0, swagger_1.ApiOperation)({ summary: 'Crear un estudiante y matricularlo automáticamente' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, student_dto_1.CreateStudentDto]),
    __metadata("design:returntype", Promise)
], StudentController.prototype, "createStudentWithEnrollment", null);
__decorate([
    (0, common_1.Post)('bulk'),
    (0, common_1.HttpCode)(201),
    (0, swagger_1.ApiOperation)({ summary: 'Creación masiva de estudiantes' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, student_dto_1.BulkCreateStudentsDto]),
    __metadata("design:returntype", Promise)
], StudentController.prototype, "bulkCreateStudents", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Actualizar un estudiante' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, student_dto_1.UpdateStudentDto]),
    __metadata("design:returntype", Promise)
], StudentController.prototype, "updateStudent", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Listar o buscar estudiantes' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id' }),
    (0, swagger_1.ApiQuery)({ name: 'listId', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'classroomListId', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'unitNumber', required: false }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Query)('listId')),
    __param(2, (0, common_1.Query)('classroomListId')),
    __param(3, (0, common_1.Query)('unitNumber')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], StudentController.prototype, "getStudents", null);
exports.StudentController = StudentController = __decorate([
    (0, swagger_1.ApiTags)('Students'),
    (0, common_1.Controller)('students'),
    __metadata("design:paramtypes", [create_student_use_case_1.CreateStudentUseCase,
        create_student_with_enrollment_use_case_1.CreateStudentWithEnrollmentUseCase,
        update_student_use_case_1.UpdateStudentUseCase,
        bulk_create_students_use_case_1.BulkCreateStudentsUseCase,
        get_students_use_case_1.GetStudentsUseCase])
], StudentController);
//# sourceMappingURL=student.controller.js.map