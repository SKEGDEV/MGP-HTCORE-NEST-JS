import { ApiProperty } from '@nestjs/swagger';

export class EvaluateActivityDto {
  @ApiProperty({ description: 'ID de la asignación del estudiante a la clase' })
  classroomStudentId: number;

  @ApiProperty({ description: 'ID de la actividad de la clase' })
  activityClassId: number;

  @ApiProperty({ description: 'Nota procedimental' })
  proceduralQualification: number;

  @ApiProperty({ description: 'Nota declarativa' })
  declarativeQualification: number;

  @ApiProperty({ description: 'Nota actitudinal' })
  attitudinalQualification: number;
}
