import { Controller, Post, Get, Body, Headers, HttpCode, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiHeader } from '@nestjs/swagger';
import { CreateClassroomUseCase } from '../../application/use-cases/create-classroom.use-case';
import { GetClassroomsUseCase } from '../../application/use-cases/get-classrooms.use-case';
import { CreateClassroomDto, GetClassroomsQueryDto } from '../dtos/classroom.dto';

@ApiTags('Classrooms')
@Controller('classrooms')
export class ClassroomController {
  constructor(
    private readonly createClassroomUseCase: CreateClassroomUseCase,
    private readonly getClassroomsUseCase: GetClassroomsUseCase,
  ) {}

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Crear una nueva clase' })
  @ApiHeader({ name: 'x-user-id', description: 'ID del usuario autenticado' })
  @ApiResponse({ status: 201, description: 'Clase creada exitosamente' })
  async createClassroom(
    @Headers('x-user-id') userId: string,
    @Body() dto: CreateClassroomDto,
  ) {
    return this.createClassroomUseCase.execute({
      userId,
      name: dto.name,
      type: dto.type,
    });
  }

  @Get()
  @HttpCode(200)
  @ApiOperation({ summary: 'Listar las clases del usuario' })
  @ApiHeader({ name: 'x-user-id', description: 'ID del usuario autenticado' })
  @ApiResponse({ status: 200, description: 'Listado de clases' })
  async getClassrooms(
    @Headers('x-user-id') userId: string,
    @Query() query: GetClassroomsQueryDto,
  ) {
    return this.getClassroomsUseCase.execute({
      userId,
      year: query.year,
    });
  }
}
