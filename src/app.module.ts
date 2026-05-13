import { Module } from '@nestjs/common';
import { PrismaService } from './infrastructure/prisma/prisma.service';
import { ActivityController } from './presentation/controllers/activity.controller';
import { ReportController } from './presentation/controllers/report.controller';
import { ClassroomController } from './presentation/controllers/classroom.controller';
import { StudentListController } from './presentation/controllers/student-list.controller';
import { StudentController } from './presentation/controllers/student.controller';

import { EvaluateActivityStudentUseCase } from './application/use-cases/evaluate-activity-student.use-case';
import { CreateActivityUseCase } from './application/use-cases/create-activity.use-case';
import { GetActivitiesUseCase } from './application/use-cases/get-activities.use-case';

import { CreateClassroomUseCase } from './application/use-cases/create-classroom.use-case';
import { GetClassroomsUseCase } from './application/use-cases/get-classrooms.use-case';

import { CreateStudentListUseCase } from './application/use-cases/create-student-list.use-case';
import { GetStudentListsUseCase } from './application/use-cases/get-student-lists.use-case';
import { AssociateListToClassroomUseCase } from './application/use-cases/associate-list-to-classroom.use-case';

import { CreateStudentUseCase } from './application/use-cases/create-student.use-case';
import { CreateStudentWithEnrollmentUseCase } from './application/use-cases/create-student-with-enrollment.use-case';
import { UpdateStudentUseCase } from './application/use-cases/update-student.use-case';
import { BulkCreateStudentsUseCase } from './application/use-cases/bulk-create-students.use-case';
import { GetStudentsUseCase } from './application/use-cases/get-students.use-case';

import { GetReportDataUseCase } from './application/use-cases/get-report-data.use-case';

@Module({
  imports: [],
  controllers: [
    ActivityController, 
    ReportController,
    ClassroomController,
    StudentListController,
    StudentController,
  ],
  providers: [
    PrismaService, 
    EvaluateActivityStudentUseCase,
    CreateActivityUseCase,
    GetActivitiesUseCase,
    CreateClassroomUseCase,
    GetClassroomsUseCase,
    CreateStudentListUseCase,
    GetStudentListsUseCase,
    AssociateListToClassroomUseCase,
    CreateStudentUseCase,
    CreateStudentWithEnrollmentUseCase,
    UpdateStudentUseCase,
    BulkCreateStudentsUseCase,
    GetStudentsUseCase,
    GetReportDataUseCase,
  ],
})
export class AppModule {}
