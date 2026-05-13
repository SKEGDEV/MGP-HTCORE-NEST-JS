import { GetReportDataUseCase } from '../../application/use-cases/get-report-data.use-case';
export declare class ReportRequestDto {
    reportKey: 'QUALIFICATIONS' | 'COTEJO';
    reportPayload: Record<string, any>;
}
export declare class ReportController {
    private readonly getReportDataUseCase;
    constructor(getReportDataUseCase: GetReportDataUseCase);
    generateReport(userId: string, dto: ReportRequestDto): Promise<{
        metadata: {
            [x: string]: any;
        };
        data: any[];
    }>;
}
