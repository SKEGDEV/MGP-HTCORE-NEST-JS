import { Controller, Post, Get, Body, Headers, HttpCode, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiHeader, ApiParam } from '@nestjs/swagger';
import { EvaluateActivityStudentUseCase } from '../../application/use-cases/evaluate-activity-student.use-case';
import { CreateActivityUseCase } from '../../application/use-cases/create-activity.use-case';
import { GetActivitiesUseCase } from '../../application/use-cases/get-activities.use-case';
import { EvaluateActivityDto } from '../dtos/evaluate-activity.dto';
import { CreateActivityDto } from '../dtos/activity.dto';

@ApiTags('Activities')
@Controller('activities')
export class ActivityController {
  constructor(
    private readonly evaluateActivityUseCase: EvaluateActivityStudentUseCase,
    private readonly createActivityUseCase: CreateActivityUseCase,
    private readonly getActivitiesUseCase: GetActivitiesUseCase,
  ) {}

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Crear una nueva actividad y matricular a la clase' })
  @ApiHeader({ name: 'x-user-id' })
  async createActivity(
    @Headers('x-user-id') userId: string,
    @Body() dto: CreateActivityDto,
  ) {
    return this.createActivityUseCase.execute(userId, dto);
  }

  @Get('student/:classroomStudentId')
  @HttpCode(200)
  @ApiOperation({ summary: 'Obtener las actividades de un estudiante' })
  @ApiHeader({ name: 'x-user-id' })
  @ApiParam({ name: 'classroomStudentId' })
  async getActivitiesForStudent(
    @Headers('x-user-id') userId: string,
    @Param('classroomStudentId', ParseIntPipe) classroomStudentId: number,
  ) {
    return this.getActivitiesUseCase.getActivitiesForStudent(userId, classroomStudentId);
  }

  @Get(':activityClassId/students')
  @HttpCode(200)
  @ApiOperation({ summary: 'Obtener los estudiantes matriculados en una actividad' })
  @ApiHeader({ name: 'x-user-id' })
  @ApiParam({ name: 'activityClassId' })
  async getStudentsForActivity(
    @Headers('x-user-id') userId: string,
    @Param('activityClassId', ParseIntPipe) activityClassId: number,
  ) {
    return this.getActivitiesUseCase.getStudentsForActivity(userId, activityClassId);
  }

  @Post('evaluate')
  @HttpCode(200)
  @ApiOperation({ summary: 'Evaluar actividad de un estudiante y recalcular su nota total' })
  @ApiHeader({ name: 'x-user-id', description: 'ID del usuario autenticado inyectado por API Gateway', required: true })
  @ApiResponse({ status: 200, description: 'Evaluación procesada exitosamente' })
  async evaluateStudentActivity(
    @Headers('x-user-id') userId: string,
    @Body() dto: EvaluateActivityDto,
  ) {
    const result = await this.evaluateActivityUseCase.execute({
      userId,
      classroomStudentId: dto.classroomStudentId,
      activityClassId: dto.activityClassId,
      declarativeQualification: dto.declarativeQualification,
      attitudinalQualification: dto.attitudinalQualification,
      proceduralQualification: dto.proceduralQualification,
    });

    return result;
  }
}
