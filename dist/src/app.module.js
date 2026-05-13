"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("./infrastructure/prisma/prisma.service");
const activity_controller_1 = require("./presentation/controllers/activity.controller");
const report_controller_1 = require("./presentation/controllers/report.controller");
const classroom_controller_1 = require("./presentation/controllers/classroom.controller");
const student_list_controller_1 = require("./presentation/controllers/student-list.controller");
const student_controller_1 = require("./presentation/controllers/student.controller");
const evaluate_activity_student_use_case_1 = require("./application/use-cases/evaluate-activity-student.use-case");
const create_activity_use_case_1 = require("./application/use-cases/create-activity.use-case");
const get_activities_use_case_1 = require("./application/use-cases/get-activities.use-case");
const create_classroom_use_case_1 = require("./application/use-cases/create-classroom.use-case");
const get_classrooms_use_case_1 = require("./application/use-cases/get-classrooms.use-case");
const create_student_list_use_case_1 = require("./application/use-cases/create-student-list.use-case");
const get_student_lists_use_case_1 = require("./application/use-cases/get-student-lists.use-case");
const associate_list_to_classroom_use_case_1 = require("./application/use-cases/associate-list-to-classroom.use-case");
const create_student_use_case_1 = require("./application/use-cases/create-student.use-case");
const create_student_with_enrollment_use_case_1 = require("./application/use-cases/create-student-with-enrollment.use-case");
const update_student_use_case_1 = require("./application/use-cases/update-student.use-case");
const bulk_create_students_use_case_1 = require("./application/use-cases/bulk-create-students.use-case");
const get_students_use_case_1 = require("./application/use-cases/get-students.use-case");
const get_report_data_use_case_1 = require("./application/use-cases/get-report-data.use-case");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [],
        controllers: [
            activity_controller_1.ActivityController,
            report_controller_1.ReportController,
            classroom_controller_1.ClassroomController,
            student_list_controller_1.StudentListController,
            student_controller_1.StudentController,
        ],
        providers: [
            prisma_service_1.PrismaService,
            evaluate_activity_student_use_case_1.EvaluateActivityStudentUseCase,
            create_activity_use_case_1.CreateActivityUseCase,
            get_activities_use_case_1.GetActivitiesUseCase,
            create_classroom_use_case_1.CreateClassroomUseCase,
            get_classrooms_use_case_1.GetClassroomsUseCase,
            create_student_list_use_case_1.CreateStudentListUseCase,
            get_student_lists_use_case_1.GetStudentListsUseCase,
            associate_list_to_classroom_use_case_1.AssociateListToClassroomUseCase,
            create_student_use_case_1.CreateStudentUseCase,
            create_student_with_enrollment_use_case_1.CreateStudentWithEnrollmentUseCase,
            update_student_use_case_1.UpdateStudentUseCase,
            bulk_create_students_use_case_1.BulkCreateStudentsUseCase,
            get_students_use_case_1.GetStudentsUseCase,
            get_report_data_use_case_1.GetReportDataUseCase,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map