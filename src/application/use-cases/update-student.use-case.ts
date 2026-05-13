import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { Student } from '@prisma/client';
import { UpdateStudentDto } from '../../presentation/dtos/student.dto';
import { RecordNotFoundException, UnauthorizedAccessError } from '../../domain/errors/business.error';

@Injectable()
export class UpdateStudentUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(userId: string, studentId: number, dto: UpdateStudentDto): Promise<Student> {
    const student = await this.prisma.student.findUnique({
      where: { id: studentId, deletedAt: null }
    });

    if (!student) throw new RecordNotFoundException();
    if (student.userId !== userId) throw new UnauthorizedAccessError();

    return this.prisma.student.update({
      where: { id: studentId },
      data: {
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
