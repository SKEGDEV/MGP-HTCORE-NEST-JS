import { ApiProperty } from '@nestjs/swagger';
import { Grade, Section, Level } from '@prisma/client';

export class CreateStudentListDto {
  @ApiProperty({ description: 'Nombre personalizado de la lista' })
  name: string;

  @ApiProperty({ enum: Grade, description: 'Grado' })
  grade: Grade;

  @ApiProperty({ enum: Section, description: 'Sección' })
  section: Section;

  @ApiProperty({ enum: Level, description: 'Nivel' })
  level: Level;
}

export class AssociateListToClassroomDto {
  @ApiProperty({ description: 'ID de la clase a la cual asociar' })
  classroomId: number;
}
