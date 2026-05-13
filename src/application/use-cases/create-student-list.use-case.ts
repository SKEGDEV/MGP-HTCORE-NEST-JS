import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { Grade, Section, Level, StudentList } from '@prisma/client';

export interface CreateStudentListDto {
  userId: string;
  name: string;
  grade: Grade;
  section: Section;
  level: Level;
}

@Injectable()
export class CreateStudentListUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(dto: CreateStudentListDto): Promise<StudentList> {
    return this.prisma.studentList.create({
      data: {
        userId: dto.userId,
        name: dto.name,
        grade: dto.grade,
        section: dto.section,
        level: dto.level,
        recordDate: new Date(),
      }
    });
  }
}
