import { Controller, Post, Body, Headers, HttpCode } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiHeader } from '@nestjs/swagger';
import { GetReportDataUseCase } from '../../application/use-cases/get-report-data.use-case';

export class ReportRequestDto {
  reportKey: 'QUALIFICATIONS' | 'COTEJO';
  reportPayload: Record<string, any>;
}

@ApiTags('Reports')
@Controller('reports')
export class ReportController {
  constructor(private readonly getReportDataUseCase: GetReportDataUseCase) {}
  
  @Post()
  @HttpCode(200)
  @ApiOperation({ summary: 'Generar reporte dinámico basado en un reportKey' })
  @ApiHeader({ name: 'x-user-id', description: 'ID del usuario autenticado' })
  @ApiResponse({ status: 200, description: 'Reporte generado' })
  async generateReport(
    @Headers('x-user-id') userId: string,
    @Body() dto: ReportRequestDto,
  ) {
    const data = await this.getReportDataUseCase.execute({
      userId,
      reportKey: dto.reportKey,
      payload: dto.reportPayload,
    });

    return {
      metadata: { ...dto.reportPayload },
      data,
    };
  }
}
