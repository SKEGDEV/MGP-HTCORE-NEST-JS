import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { ClassroomType, Classroom } from '@prisma/client';

export interface CreateClassroomDto {
  userId: string;
  name: string;
  type: ClassroomType;
}

@Injectable()
export class CreateClassroomUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(dto: CreateClassroomDto): Promise<Classroom> {
    return this.prisma.classroom.create({
      data: {
        userId: dto.userId,
        name: dto.name,
        type: dto.type,
        recordDate: new Date(),
      }
    });
  }
}
