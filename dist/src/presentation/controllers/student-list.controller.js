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
exports.StudentListController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const create_student_list_use_case_1 = require("../../application/use-cases/create-student-list.use-case");
const get_student_lists_use_case_1 = require("../../application/use-cases/get-student-lists.use-case");
const associate_list_to_classroom_use_case_1 = require("../../application/use-cases/associate-list-to-classroom.use-case");
const student_list_dto_1 = require("../dtos/student-list.dto");
let StudentListController = class StudentListController {
    createListUseCase;
    getListsUseCase;
    associateUseCase;
    constructor(createListUseCase, getListsUseCase, associateUseCase) {
        this.createListUseCase = createListUseCase;
        this.getListsUseCase = getListsUseCase;
        this.associateUseCase = associateUseCase;
    }
    async createList(userId, dto) {
        return this.createListUseCase.execute({
            userId,
            ...dto,
        });
    }
    async getLists(userId) {
        return this.getListsUseCase.execute(userId);
    }
    async associateList(userId, listId, dto) {
        return this.associateUseCase.execute({
            userId,
            listId,
            classroomId: dto.classroomId,
        });
    }
};
exports.StudentListController = StudentListController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(201),
    (0, swagger_1.ApiOperation)({ summary: 'Crear una nueva lista de alumnos' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id', description: 'ID del usuario autenticado' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Lista creada exitosamente' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, student_list_dto_1.CreateStudentListDto]),
    __metadata("design:returntype", Promise)
], StudentListController.prototype, "createList", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Listar las listas de alumnos del usuario' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id', description: 'ID del usuario autenticado' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Listado de listas' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], StudentListController.prototype, "getLists", null);
__decorate([
    (0, common_1.Post)(':id/classrooms'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Asociar una lista a una clase y matricular alumnos' }),
    (0, swagger_1.ApiHeader)({ name: 'x-user-id', description: 'ID del usuario autenticado' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'ID de la lista (listId)' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Lista asociada exitosamente' }),
    __param(0, (0, common_1.Headers)('x-user-id')),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, student_list_dto_1.AssociateListToClassroomDto]),
    __metadata("design:returntype", Promise)
], StudentListController.prototype, "associateList", null);
exports.StudentListController = StudentListController = __decorate([
    (0, swagger_1.ApiTags)('Student Lists'),
    (0, common_1.Controller)('student-lists'),
    __metadata("design:paramtypes", [create_student_list_use_case_1.CreateStudentListUseCase,
        get_student_lists_use_case_1.GetStudentListsUseCase,
        associate_list_to_classroom_use_case_1.AssociateListToClassroomUseCase])
], StudentListController);
//# sourceMappingURL=student-list.controller.js.map