import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ActivityType, ActivitySubType } from '@prisma/client';

export class CreateActivityDto {
  @ApiProperty()
  name: string; // Equivalent to proceduralName in legacy

  @ApiPropertyOptional()
  declarativeName?: string;

  @ApiPropertyOptional()
  attitudinalName?: string;

  @ApiProperty()
  proceduralQualification: number;

  @ApiPropertyOptional()
  declarativeQualification?: number;

  @ApiPropertyOptional()
  attitudinalQualification?: number;

  @ApiProperty()
  classroomListId: number;

  @ApiProperty()
  unitNumber: number;

  @ApiProperty({ enum: ActivityType })
  type: ActivityType;

  @ApiProperty({ enum: ActivitySubType })
  subType: ActivitySubType;
}
