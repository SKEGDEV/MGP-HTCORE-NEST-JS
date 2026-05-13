import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { BulkCreateStudentsDto } from '../../presentation/dtos/student.dto';
import { RecordNotFoundException, UnauthorizedAccessError } from '../../domain/errors/business.error';

@Injectable()
export class BulkCreateStudentsUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(userId: string, dto: BulkCreateStudentsDto) {
    if (dto.students.length === 0) return { count: 0 };

    // Validar listId (asumiendo que todos vienen para el mismo listId en un batch, 
    // pero verificaremos uno por uno o el primero por simplificar si garantizan que es la misma lista)
    const listIds = [...new Set(dto.students.map(s => s.listId))];
    
    for (const listId of listIds) {
      const list = await this.prisma.studentList.findUnique({ where: { id: listId, deletedAt: null } });
      if (!list) throw new RecordNotFoundException();
      if (list.userId !== userId) throw new UnauthorizedAccessError();
    }

    const dataToInsert = dto.students.map(s => ({
      userId,
      listId: s.listId,
      firstName: s.firstName,
      lastName: s.lastName,
      code: s.code,
      birthday: s.birthday,
      motherNumber: s.motherNumber,
      fatherNumber: s.fatherNumber,
      phoneNumber: s.phoneNumber,
    }));

    return this.prisma.student.createMany({
      data: dataToInsert
    });
  }
}
