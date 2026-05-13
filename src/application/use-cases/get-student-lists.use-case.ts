import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { StudentList } from '@prisma/client';

@Injectable()
export class GetStudentListsUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(userId: string): Promise<StudentList[]> {
    return this.prisma.studentList.findMany({
      where: {
        userId,
        deletedAt: null,
      },
      orderBy: { recordDate: 'desc' },
    });
  }
}
