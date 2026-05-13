import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { Student } from '@prisma/client';

export interface GetStudentsQuery {
  userId: string;
  listId?: number;
  classroomListId?: number;
  unitNumber?: number;
}

@Injectable()
export class GetStudentsUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(query: GetStudentsQuery) {
    const { userId, listId, classroomListId, unitNumber } = query;

    if (classroomListId && unitNumber) {
      // Logic for sp_get_classroom_student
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

    // Logic for sp_getstudent_list
    const whereClause: any = {
      userId,
      deletedAt: null,
    };
    if (listId) whereClause.listId = listId;

    return this.prisma.student.findMany({
      where: whereClause,
      orderBy: [{ lastName: 'asc' }, { firstName: 'asc' }]
    });
  }
}
