import { Test, TestingModule } from '@nestjs/testing';
import { EvaluateActivityStudentUseCase } from './evaluate-activity-student.use-case';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { mockDeep, DeepMockProxy } from 'jest-mock-extended';
import { RecordNotFoundException, UnauthorizedAccessError } from '../../domain/errors/business.error';

describe('EvaluateActivityStudentUseCase', () => {
  let useCase: EvaluateActivityStudentUseCase;
  let prismaMock: DeepMockProxy<PrismaService>;

  beforeEach(async () => {
    prismaMock = mockDeep<PrismaService>();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EvaluateActivityStudentUseCase,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    useCase = module.get<EvaluateActivityStudentUseCase>(EvaluateActivityStudentUseCase);
  });

  it('should throw RecordNotFoundException if classroomStudent does not exist', async () => {
    prismaMock.classroomStudent.findUnique.mockResolvedValue(null);

    await expect(
      useCase.execute({
        userId: '123e4567-e89b-12d3-a456-426614174000',
        classroomStudentId: 1,
        activityClassId: 2,
        declarativeQualification: 10,
        attitudinalQualification: 5,
        proceduralQualification: 5,
      })
    ).rejects.toThrow(RecordNotFoundException);
  });

  it('should throw UnauthorizedAccessError if teacher userId does not match', async () => {
    prismaMock.classroomStudent.findUnique.mockResolvedValue({
      id: 1,
      studentId: 1,
      classroomListId: 1,
      unitNumber: 1,
      qualification: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
      classroomList: {
        id: 1,
        classroomId: 1,
        listId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null,
        classroom: {
          id: 1,
          userId: 'wrong-user-id',
          name: 'Math',
          type: 'UNIDAD',
          status: 'ACTIVE',
          recordDate: new Date(),
          createdAt: new Date(),
          updatedAt: new Date(),
          deletedAt: null,
        }
      }
    } as any);

    await expect(
      useCase.execute({
        userId: '123e4567-e89b-12d3-a456-426614174000',
        classroomStudentId: 1,
        activityClassId: 2,
        declarativeQualification: 10,
        attitudinalQualification: 5,
        proceduralQualification: 5,
      })
    ).rejects.toThrow(UnauthorizedAccessError);
  });

  it('should create new evaluation and update classroomStudent qualification', async () => {
    const userId = '123e4567-e89b-12d3-a456-426614174000';
    prismaMock.classroomStudent.findUnique.mockResolvedValue({
      id: 1,
      classroomList: { classroom: { userId } }
    } as any);

    prismaMock.activityStudent.findFirst.mockResolvedValue(null);

    const txMock = {
      activityStudent: { create: jest.fn().mockResolvedValue({ id: 10 }) },
      classroomStudent: { update: jest.fn().mockResolvedValue({ id: 1, qualification: 20 }) },
    };

    prismaMock.$transaction.mockImplementation(async (cb) => cb(txMock as any));

    await useCase.execute({
      userId,
      classroomStudentId: 1,
      activityClassId: 2,
      declarativeQualification: 10,
      attitudinalQualification: 5,
      proceduralQualification: 5,
    });

    expect(txMock.activityStudent.create).toHaveBeenCalledWith({
      data: {
        classroomStudentId: 1,
        activityClassId: 2,
        declarativeQualification: 10,
        attitudinalQualification: 5,
        proceduralQualification: 5,
      }
    });

    expect(txMock.classroomStudent.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: {
        qualification: { increment: 20 }
      }
    });
  });
});
