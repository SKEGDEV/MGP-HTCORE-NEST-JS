import { CreateActivityUseCase } from './create-activity.use-case';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { RecordNotFoundException } from '../../domain/errors/business.error';
import { mockDeep, DeepMockProxy } from 'jest-mock-extended';
import { CreateActivityDto } from '../../presentation/dtos/activity.dto';
import { ActivityType, ActivitySubType } from '@prisma/client';

describe('CreateActivityUseCase', () => {
  let useCase: CreateActivityUseCase;
  let prismaMock: DeepMockProxy<PrismaService>;

  beforeEach(() => {
    prismaMock = mockDeep<PrismaService>();
    useCase = new CreateActivityUseCase(prismaMock);
  });

  it('should throw RecordNotFoundException if classroomList does not exist', async () => {
    prismaMock.classroomList.findUnique.mockResolvedValue(null);

    const dto: CreateActivityDto = {
      name: 'Act1', proceduralQualification: 10, classroomListId: 1, unitNumber: 1, type: ActivityType.PROCEDIMENTAL, subType: ActivitySubType.TAREA
    };
    await expect(useCase.execute('u1', dto)).rejects.toThrow(RecordNotFoundException);
  });

  it('should create activity and auto-enroll students', async () => {
    prismaMock.classroomList.findUnique.mockResolvedValue({ id: 1, classroom: { userId: 'u1' } } as any);
    
    const txMock = {
      activityClass: {
        create: jest.fn().mockResolvedValue({ id: 99 }),
      },
      classroomStudent: {
        findMany: jest.fn().mockResolvedValue([{ id: 10 }, { id: 20 }]),
      },
      activityStudent: {
        createMany: jest.fn().mockResolvedValue({ count: 2 }),
      }
    };
    prismaMock.$transaction.mockImplementation(async (callback) => callback(txMock as any));

    const dto: CreateActivityDto = {
      name: 'Act1', proceduralQualification: 10, classroomListId: 1, unitNumber: 1, type: ActivityType.PROCEDIMENTAL, subType: ActivitySubType.TAREA
    };

    const result = await useCase.execute('u1', dto);

    expect(result.id).toBe(99);
    expect(txMock.activityStudent.createMany).toHaveBeenCalledWith({
      data: [
        { classroomStudentId: 10, activityClassId: 99, declarativeQualification: 0, attitudinalQualification: 0, proceduralQualification: 0 },
        { classroomStudentId: 20, activityClassId: 99, declarativeQualification: 0, attitudinalQualification: 0, proceduralQualification: 0 }
      ]
    });
  });
});
