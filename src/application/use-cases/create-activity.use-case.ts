import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { RecordNotFoundException, UnauthorizedAccessError } from '../../domain/errors/business.error';
import { CreateActivityDto } from '../../presentation/dtos/activity.dto';
import { ActivityClass } from '@prisma/client';

@Injectable()
export class CreateActivityUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(userId: string, dto: CreateActivityDto): Promise<ActivityClass> {
    const classroomList = await this.prisma.classroomList.findUnique({
      where: { id: dto.classroomListId, deletedAt: null },
      include: { classroom: true }
    });

    if (!classroomList) throw new RecordNotFoundException();
    if (classroomList.classroom.userId !== userId) throw new UnauthorizedAccessError();

    // Logic based on sp_create_activity
    let declarative = 0, procedural = 0, attitudinal = 0;

    if (!dto.declarativeQualification || dto.declarativeQualification === 0) {
      declarative = dto.proceduralQualification * 0.05;
      procedural = dto.proceduralQualification - declarative;
    } else {
      declarative = dto.declarativeQualification;
      procedural = dto.proceduralQualification;
    }

    if (!dto.attitudinalQualification || dto.attitudinalQualification === 0) {
      attitudinal = dto.proceduralQualification * 0.10;
      procedural = procedural - attitudinal;
    } else {
      attitudinal = dto.attitudinalQualification;
    }

    if (dto.subType === 'EXAMEN' || dto.subType === 'PROYECTO') {
      procedural = dto.proceduralQualification;
    }

    return await this.prisma.$transaction(async (tx) => {
      // 1. Create main ActivityClass (Procedural base)
      const activity = await tx.activityClass.create({
        data: {
          name: dto.name,
          date: new Date(),
          qualification: procedural,
          classroomListId: dto.classroomListId,
          type: dto.type,
          subType: dto.subType,
        }
      });

      // Se omiten los registros redundantes para Declarative y Attitudinal
      // porque el nuevo schema tiene esas columnas directamente en ActivityStudent.

      // 2. Fetch all ClassroomStudents in that list for that unit
      const studentsInClass = await tx.classroomStudent.findMany({
        where: {
          classroomListId: dto.classroomListId,
          unitNumber: dto.unitNumber,
          deletedAt: null
        }
      });

      // 3. Auto-enroll them in the activity with 0 qualification initially
      if (studentsInClass.length > 0) {
        const enrollments = studentsInClass.map(s => ({
          classroomStudentId: s.id,
          activityClassId: activity.id,
          declarativeQualification: 0,
          attitudinalQualification: 0,
          proceduralQualification: 0,
        }));
        
        await tx.activityStudent.createMany({
          data: enrollments
        });
      }

      return activity;
    });
  }
}
