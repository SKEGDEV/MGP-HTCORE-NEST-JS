import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { Student } from '@prisma/client';
import { CreateStudentDto } from '../../presentation/dtos/student.dto';
import { RecordNotFoundException, UnauthorizedAccessError } from '../../domain/errors/business.error';

@Injectable()
export class CreateStudentUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(userId: string, dto: CreateStudentDto): Promise<Student> {
    const list = await this.prisma.studentList.findUnique({
      where: { id: dto.listId, deletedAt: null }
    });

    if (!list) throw new RecordNotFoundException();
    if (list.userId !== userId) throw new UnauthorizedAccessError();

    return this.prisma.student.create({
      data: {
        userId,
        listId: dto.listId,
        firstName: dto.firstName,
        lastName: dto.lastName,
        code: dto.code,
        birthday: dto.birthday,
        motherNumber: dto.motherNumber,
        fatherNumber: dto.fatherNumber,
        phoneNumber: dto.phoneNumber,
      }
    });
  }
}
