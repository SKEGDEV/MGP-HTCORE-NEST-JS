import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { Student } from '@prisma/client';
import { CreateStudentDto } from '../../presentation/dtos/student.dto';
import { RecordNotFoundException, UnauthorizedAccessError } from '../../domain/errors/business.error';

@Injectable()
export class CreateStudentWithEnrollmentUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(userId: string, dto: CreateStudentDto): Promise<Student> {
    const list = await this.prisma.studentList.findUnique({
      where: { id: dto.listId, deletedAt: null },
      include: {
        classroomLists: {
          include: {
            activityClasses: true
          }
        }
      }
    });

    if (!list) throw new RecordNotFoundException();
    if (list.userId !== userId) throw new UnauthorizedAccessError();

    return await this.prisma.$transaction(async (tx) => {
      // 1. Create Student
      const student = await tx.student.create({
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

      // 2. Map through classroomLists to enroll the student
      for (const classroomList of list.classroomLists) {
        // En un diseño real deberíamos saber las unidades (1 al 4) para las que existe esta lista,
        // pero la lógica legacy creaba 1 registro ClassroomStudent por cada unidad existente en la DB.
        // Aquí simplificaremos asumiendo que un estudiante se inscribe en las unidades que ya estén 
        // mapeadas, pero si debemos respetar SQL, SQL leía "DISTINCT Cstudent_unit_number".
        // Para respetar la integridad de datos, buscaremos qué unidades ya están configuradas para este classroomList.
        
        const existingClassroomStudents = await tx.classroomStudent.findMany({
          where: { classroomListId: classroomList.id },
          distinct: ['unitNumber'],
          select: { unitNumber: true }
        });

        for (const ec of existingClassroomStudents) {
          const classroomStudent = await tx.classroomStudent.create({
            data: {
              studentId: student.id,
              classroomListId: classroomList.id,
              unitNumber: ec.unitNumber,
              qualification: 0
            }
          });

          // 3. Matricular en las actividades correspondientes a esa clase
          for (const activity of classroomList.activityClasses) {
            await tx.activityStudent.create({
              data: {
                classroomStudentId: classroomStudent.id,
                activityClassId: activity.id,
                declarativeQualification: 0,
                attitudinalQualification: 0,
                proceduralQualification: 0,
              }
            });
          }
        }
      }

      return student;
    });
  }
}
