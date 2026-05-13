import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { RecordNotFoundException, UnauthorizedAccessError } from '../../domain/errors/business.error';
import { ActivityStudent } from '@prisma/client';

export interface EvaluateActivityStudentDto {
  userId: string; // From API Gateway
  classroomStudentId: number;
  activityClassId: number;
  declarativeQualification: number;
  attitudinalQualification: number;
  proceduralQualification: number;
}

@Injectable()
export class EvaluateActivityStudentUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(dto: EvaluateActivityStudentDto): Promise<ActivityStudent> {
    const { 
      userId, 
      classroomStudentId, 
      activityClassId, 
      declarativeQualification, 
      attitudinalQualification, 
      proceduralQualification 
    } = dto;

    // Verificar que el classroomStudent pertenece a un Classroom donde el userId sea el profesor
    const classroomStudent = await this.prisma.classroomStudent.findUnique({
      where: { id: classroomStudentId, deletedAt: null },
      include: {
        classroomList: {
          include: {
            classroom: true
          }
        }
      }
    });

    if (!classroomStudent) {
      throw new RecordNotFoundException();
    }

    if (classroomStudent.classroomList.classroom.userId !== userId) {
      throw new UnauthorizedAccessError();
    }

    // Verificar si ya existe la evaluación para hacer un update o create
    const existingEvaluation = await this.prisma.activityStudent.findFirst({
      where: {
        classroomStudentId,
        activityClassId,
        deletedAt: null
      }
    });

    const newTotal = declarativeQualification + attitudinalQualification + proceduralQualification;
    const oldTotal = existingEvaluation 
      ? (existingEvaluation.declarativeQualification + existingEvaluation.attitudinalQualification + existingEvaluation.proceduralQualification)
      : 0;
    
    const qualificationDiff = newTotal - oldTotal;

    // Utilizar una transacción para mantener la consistencia (reemplazo del Trigger de BD)
    return await this.prisma.$transaction(async (tx) => {
      let evaluation: ActivityStudent;

      if (existingEvaluation) {
        evaluation = await tx.activityStudent.update({
          where: { id: existingEvaluation.id },
          data: {
            declarativeQualification,
            attitudinalQualification,
            proceduralQualification,
          }
        });
      } else {
        evaluation = await tx.activityStudent.create({
          data: {
            classroomStudentId,
            activityClassId,
            declarativeQualification,
            attitudinalQualification,
            proceduralQualification,
          }
        });
      }

      // Actualizar la nota general del estudiante en la clase
      if (qualificationDiff !== 0) {
        await tx.classroomStudent.update({
          where: { id: classroomStudentId },
          data: {
            qualification: {
              increment: qualificationDiff
            }
          }
        });
      }

      return evaluation;
    });
  }
}
