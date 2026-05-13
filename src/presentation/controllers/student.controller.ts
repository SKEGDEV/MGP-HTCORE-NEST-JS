import { Controller, Post, Get, Put, Body, Headers, HttpCode, Query, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiHeader, ApiQuery } from '@nestjs/swagger';

import { CreateStudentUseCase } from '../../application/use-cases/create-student.use-case';
import { CreateStudentWithEnrollmentUseCase } from '../../application/use-cases/create-student-with-enrollment.use-case';
import { UpdateStudentUseCase } from '../../application/use-cases/update-student.use-case';
import { BulkCreateStudentsUseCase } from '../../application/use-cases/bulk-create-students.use-case';
import { GetStudentsUseCase } from '../../application/use-cases/get-students.use-case';

import { CreateStudentDto, UpdateStudentDto, BulkCreateStudentsDto } from '../dtos/student.dto';

@ApiTags('Students')
@Controller('students')
export class StudentController {
  constructor(
    private readonly createStudentUseCase: CreateStudentUseCase,
    private readonly createStudentWithEnrollmentUseCase: CreateStudentWithEnrollmentUseCase,
    private readonly updateStudentUseCase: UpdateStudentUseCase,
    private readonly bulkCreateStudentsUseCase: BulkCreateStudentsUseCase,
    private readonly getStudentsUseCase: GetStudentsUseCase,
  ) {}

  @Post()
  @HttpCode(201)
  @ApiOperation({ summary: 'Crear un estudiante (sin matriculación automática a clases)' })
  @ApiHeader({ name: 'x-user-id' })
  async createStudent(@Headers('x-user-id') userId: string, @Body() dto: CreateStudentDto) {
    return this.createStudentUseCase.execute(userId, dto);
  }

  @Post('with-enrollment')
  @HttpCode(201)
  @ApiOperation({ summary: 'Crear un estudiante y matricularlo automáticamente' })
  @ApiHeader({ name: 'x-user-id' })
  async createStudentWithEnrollment(@Headers('x-user-id') userId: string, @Body() dto: CreateStudentDto) {
    return this.createStudentWithEnrollmentUseCase.execute(userId, dto);
  }

  @Post('bulk')
  @HttpCode(201)
  @ApiOperation({ summary: 'Creación masiva de estudiantes' })
  @ApiHeader({ name: 'x-user-id' })
  async bulkCreateStudents(@Headers('x-user-id') userId: string, @Body() dto: BulkCreateStudentsDto) {
    return this.bulkCreateStudentsUseCase.execute(userId, dto);
  }

  @Put(':id')
  @HttpCode(200)
  @ApiOperation({ summary: 'Actualizar un estudiante' })
  @ApiHeader({ name: 'x-user-id' })
  async updateStudent(
    @Headers('x-user-id') userId: string, 
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStudentDto
  ) {
    return this.updateStudentUseCase.execute(userId, id, dto);
  }

  @Get()
  @HttpCode(200)
  @ApiOperation({ summary: 'Listar o buscar estudiantes' })
  @ApiHeader({ name: 'x-user-id' })
  @ApiQuery({ name: 'listId', required: false })
  @ApiQuery({ name: 'classroomListId', required: false })
  @ApiQuery({ name: 'unitNumber', required: false })
  async getStudents(
    @Headers('x-user-id') userId: string,
    @Query('listId') listId?: string,
    @Query('classroomListId') classroomListId?: string,
    @Query('unitNumber') unitNumber?: string,
  ) {
    return this.getStudentsUseCase.execute({
      userId,
      listId: listId ? parseInt(listId, 10) : undefined,
      classroomListId: classroomListId ? parseInt(classroomListId, 10) : undefined,
      unitNumber: unitNumber ? parseInt(unitNumber, 10) : undefined,
    });
  }
}
