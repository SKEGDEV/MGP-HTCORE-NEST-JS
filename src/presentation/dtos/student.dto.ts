import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateStudentDto {
  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  code: string;

  @ApiProperty()
  listId: number;

  @ApiPropertyOptional()
  birthday?: Date;

  @ApiPropertyOptional()
  motherNumber?: string;

  @ApiPropertyOptional()
  fatherNumber?: string;

  @ApiPropertyOptional()
  phoneNumber?: string;
}

export class UpdateStudentDto {
  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiProperty()
  code: string;

  @ApiPropertyOptional()
  birthday?: Date;

  @ApiPropertyOptional()
  motherNumber?: string;

  @ApiPropertyOptional()
  fatherNumber?: string;

  @ApiPropertyOptional()
  phoneNumber?: string;
}

export class BulkCreateStudentsDto {
  @ApiProperty({ type: [CreateStudentDto] })
  students: CreateStudentDto[];
}
