import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { RecordNotFoundException, UnauthorizedAccessError } from '../../domain/errors/business.error';

export interface AssociateListDto {
  userId: string;
  listId: number;
  classroomId: number;
}

@Injectable()
export class AssociateListToClassroomUseCase {
  constructor(private readonly prisma: PrismaService) { }

  async execute(dto: AssociateListDto) {
    const { userId, listId, classroomId } = dto;

    const list = await this.prisma.studentList.findUnique({ where: { id: listId, deletedAt: null } });
    if (!list) throw new RecordNotFoundException();
    if (list.userId !== userId) throw new UnauthorizedAccessError();

    const classroom = await this.prisma.classroom.findUnique({ where: { id: classroomId, deletedAt: null } });
    if (!classroom) throw new RecordNotFoundException();
    if (classroom.userId !== userId) throw new UnauthorizedAccessError();

    const students = await this.prisma.student.findMany({ where: { listId, deletedAt: null } });

    return await this.prisma.$transaction(async (tx) => {
      const classroomList = await tx.classroomList.create({
        data: {
          classroomId,
          listId,
        }
      });

      const units = classroom.type === 'UNIDAD' ? [1, 2, 3, 4] : [1];
      const classroomStudentData: any[] = [];

      for (const student of students) {
        for (const unit of units) {
          classroomStudentData.push({
            studentId: student.id,
            classroomListId: classroomList.id,
            unitNumber: unit,
            qualification: 0,
          });
        }
      }

      if (classroomStudentData.length > 0) {
        await tx.classroomStudent.createMany({
          data: classroomStudentData,
        });
      }

      return classroomList;
    });
  }
}
