import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { RecordNotFoundException, UnauthorizedAccessError } from '../../domain/errors/business.error';

export interface GetReportDataQuery {
  userId: string;
  reportKey: 'QUALIFICATIONS' | 'COTEJO';
  payload: Record<string, any>;
}

@Injectable()
export class GetReportDataUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(query: GetReportDataQuery) {
    const { userId, reportKey, payload } = query;

    if (reportKey === 'QUALIFICATIONS') {
      const studentId = parseInt(payload.studentId, 10);
      const year = parseInt(payload.year, 10);
      return this.getQualificationsData(userId, studentId, year);
    }

    if (reportKey === 'COTEJO') {
      const classroomListId = parseInt(payload.classroomListId, 10);
      const unitNumber = parseInt(payload.unitNumber, 10);
      return this.getCotejoData(userId, classroomListId, unitNumber);
    }

    throw new Error('Report key no implementado');
  }

  private async getQualificationsData(userId: string, studentId: number, year: number) {
    // Valida que el estudiante pertenezca al usuario
    const student = await this.prisma.student.findUnique({
      where: { id: studentId, deletedAt: null },
      include: { list: true }
    });

    if (!student) throw new RecordNotFoundException();
    if (student.list.userId !== userId) throw new UnauthorizedAccessError();

    // Traer todos los classroom_student del año indicado (asumiendo que year() of classroom recordDate = year)
    const startOfYear = new Date(year, 0, 1);
    const endOfYear = new Date(year, 11, 31, 23, 59, 59);

    const classroomStudents = await this.prisma.classroomStudent.findMany({
      where: {
        studentId,
        deletedAt: null,
        classroomList: {
          classroom: {
            recordDate: {
              gte: startOfYear,
              lte: endOfYear
            }
          }
        }
      },
      include: {
        classroomList: {
          include: { classroom: true }
        }
      }
    });

    // Agrupar por clase
    const qualificationsByClass: Record<string, any> = {};

    for (const cs of classroomStudents) {
      const className = cs.classroomList.classroom.name;
      if (!qualificationsByClass[className]) {
        qualificationsByClass[className] = { Name: className, unit1: 0, unit2: 0, unit3: 0, unit4: 0 };
      }
      qualificationsByClass[className][`unit${cs.unitNumber}`] = cs.qualification;
    }

    return Object.values(qualificationsByClass).map(q => {
      const average = (q.unit1 + q.unit2 + q.unit3 + q.unit4) / 4;
      return { ...q, average };
    });
  }

  private async getCotejoData(userId: string, classroomListId: number, unitNumber: number) {
    const classroomList = await this.prisma.classroomList.findUnique({
      where: { id: classroomListId, deletedAt: null },
      include: { classroom: true }
    });

    if (!classroomList) throw new RecordNotFoundException();
    if (classroomList.classroom.userId !== userId) throw new UnauthorizedAccessError();

    const activityStudents = await this.prisma.activityStudent.findMany({
      where: {
        classroomStudent: {
          classroomListId,
          unitNumber,
          deletedAt: null
        },
        deletedAt: null
      },
      include: {
        classroomStudent: {
          include: { student: true }
        },
        activityClass: true
      }
    });

    // Agrupar por estudiante
    const studentsMap: Record<number, any> = {};

    for (const as of activityStudents) {
      const st = as.classroomStudent.student;
      if (!studentsMap[st.id]) {
        studentsMap[st.id] = {
          studentId: st.id,
          studentName: `${st.lastName} ${st.firstName}`,
          activities: [],
          total: 0
        };
      }
      
      const totalAct = as.proceduralQualification + as.declarativeQualification + as.attitudinalQualification;
      studentsMap[st.id].activities.push({
        activityName: as.activityClass.name,
        procedural: as.proceduralQualification,
        declarative: as.declarativeQualification,
        attitudinal: as.attitudinalQualification,
        total: totalAct
      });
      studentsMap[st.id].total += totalAct;
    }

    return Object.values(studentsMap);
  }
}
