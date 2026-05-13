import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ClassroomType } from '@prisma/client';

export class CreateClassroomDto {
  @ApiProperty({ description: 'Nombre de la clase' })
  name: string;

  @ApiProperty({ enum: ClassroomType, description: 'Tipo de clase' })
  type: ClassroomType;
}

export class GetClassroomsQueryDto {
  @ApiPropertyOptional({ description: 'Año para filtrar', type: Number })
  year?: number;
}
