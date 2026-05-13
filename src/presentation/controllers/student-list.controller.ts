import { Controller, Post, Get, Body, Headers, HttpCode, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiHeader, ApiParam } from '@nestjs/swagger';
import { CreateStudentListUseCase } from '../../application/use-cases/create-student-list.use-case';
import { GetStudentListsUseCase } from '../../application/use-cases/get-student-lists.use-case';
import { AssociateListToClassroomUseCase } from '../../application/use-cases/associate-list-to-classroom.use-case';
import { CreateStudentListDto, AssociateListToClassroomDto } from '../dtos/student-list.dto';

@ApiTags('Student Lists')
@Controller('student-lists')
export class StudentListController {
  constructor(
    private readonly createListUseCase: CreateStudentListUseCase,
    private readonly getListsUseCase: GetStudentListsUseCase,
    private readonly associateUseCase: AssociateListToClassroomUseCase,
  ) {}

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Crear una nueva lista de alumnos' })
  @ApiHeader({ name: 'x-user-id', description: 'ID del usuario autenticado' })
  @ApiResponse({ status: 201, description: 'Lista creada exitosamente' })
  async createList(
    @Headers('x-user-id') userId: string,
    @Body() dto: CreateStudentListDto,
  ) {
    return this.createListUseCase.execute({
      userId,
      ...dto,
    });
  }

  @Get()
  @HttpCode(200)
  @ApiOperation({ summary: 'Listar las listas de alumnos del usuario' })
  @ApiHeader({ name: 'x-user-id', description: 'ID del usuario autenticado' })
  @ApiResponse({ status: 200, description: 'Listado de listas' })
  async getLists(@Headers('x-user-id') userId: string) {
    return this.getListsUseCase.execute(userId);
  }

  @Post(':id/classrooms')
  @HttpCode(200)
  @ApiOperation({ summary: 'Asociar una lista a una clase y matricular alumnos' })
  @ApiHeader({ name: 'x-user-id', description: 'ID del usuario autenticado' })
  @ApiParam({ name: 'id', description: 'ID de la lista (listId)' })
  @ApiResponse({ status: 200, description: 'Lista asociada exitosamente' })
  async associateList(
    @Headers('x-user-id') userId: string,
    @Param('id', ParseIntPipe) listId: number,
    @Body() dto: AssociateListToClassroomDto,
  ) {
    return this.associateUseCase.execute({
      userId,
      listId,
      classroomId: dto.classroomId,
    });
  }
}
