import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { UnauthorizedAccessError, RecordNotFoundException } from '../../domain/errors/business.error';

@Injectable()
export class GetActivitiesUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async getActivitiesForStudent(userId: string, classroomStudentId: number) {
    const cs = await this.prisma.classroomStudent.findUnique({
      where: { id: classroomStudentId, deletedAt: null },
      include: { classroomList: { include: { classroom: true } } }
    });

    if (!cs) throw new RecordNotFoundException();
    if (cs.classroomList.classroom.userId !== userId) throw new UnauthorizedAccessError();

    const activityStudents = await this.prisma.activityStudent.findMany({
      where: {
        classroomStudentId,
        deletedAt: null
      },
      include: {
        activityClass: true
      }
    });

    return activityStudents.map(as => {
      const qualification = as.declarativeQualification + as.attitudinalQualification + as.proceduralQualification;
      return {
        id: as.activityClass.id,
        name: as.activityClass.name,
        date: as.activityClass.date,
        type: as.activityClass.type,
        subType: as.activityClass.subType,
        qualification: qualification,
      };
    });
  }

  async getStudentsForActivity(userId: string, activityClassId: number) {
    const ac = await this.prisma.activityClass.findUnique({
      where: { id: activityClassId, deletedAt: null },
      include: { classroomList: { include: { classroom: true } } }
    });

    if (!ac) throw new RecordNotFoundException();
    if (ac.classroomList.classroom.userId !== userId) throw new UnauthorizedAccessError();

    const activityStudents = await this.prisma.activityStudent.findMany({
      where: {
        activityClassId,
        deletedAt: null
      },
      include: {
        classroomStudent: {
          include: {
            student: {
              include: { list: true }
            }
          }
        }
      }
    });

    return activityStudents.map(as => {
      const student = as.classroomStudent.student;
      const total = as.declarativeQualification + as.attitudinalQualification + as.proceduralQualification;
      return {
        id: as.id,
        name: `${student.firstName} ${student.lastName}`,
        code: student.code,
        listName: student.list.name,
        qualification: total,
        declarativeQualification: as.declarativeQualification,
        attitudinalQualification: as.attitudinalQualification,
        proceduralQualification: as.proceduralQualification,
      };
    });
  }
}
