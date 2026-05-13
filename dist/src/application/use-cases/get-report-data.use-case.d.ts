import { PrismaService } from '../../infrastructure/prisma/prisma.service';
export interface GetReportDataQuery {
    userId: string;
    reportKey: 'QUALIFICATIONS' | 'COTEJO';
    payload: Record<string, any>;
}
export declare class GetReportDataUseCase {
    private readonly prisma;
    constructor(prisma: PrismaService);
    execute(query: GetReportDataQuery): Promise<any[]>;
    private getQualificationsData;
    private getCotejoData;
}
