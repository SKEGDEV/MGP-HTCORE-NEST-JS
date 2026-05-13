import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { Classroom } from '@prisma/client';

export interface GetClassroomsQuery {
  userId: string;
  year?: number;
}

@Injectable()
export class GetClassroomsUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(query: GetClassroomsQuery): Promise<Classroom[]> {
    const { userId, year } = query;

    const whereClause: any = {
      userId,
      deletedAt: null,
    };

    if (year) {
      const startOfYear = new Date(year, 0, 1);
      const endOfYear = new Date(year, 11, 31, 23, 59, 59);
      whereClause.recordDate = {
        gte: startOfYear,
        lte: endOfYear,
      };
    }

    return this.prisma.classroom.findMany({
      where: whereClause,
      orderBy: { recordDate: 'desc' },
    });
  }
}
