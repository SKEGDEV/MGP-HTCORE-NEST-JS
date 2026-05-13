import { AssociateListToClassroomUseCase } from './associate-list-to-classroom.use-case';
import { PrismaService } from '../../infrastructure/prisma/prisma.service';
import { RecordNotFoundException, UnauthorizedAccessError } from '../../domain/errors/business.error';
import { mockDeep, DeepMockProxy } from 'jest-mock-extended';

describe('AssociateListToClassroomUseCase', () => {
  let useCase: AssociateListToClassroomUseCase;
  let prismaMock: DeepMockProxy<PrismaService>;

  beforeEach(() => {
    prismaMock = mockDeep<PrismaService>();
    useCase = new AssociateListToClassroomUseCase(prismaMock);
  });

  it('should throw RecordNotFoundException if list does not exist', async () => {
    prismaMock.studentList.findUnique.mockResolvedValue(null);

    await expect(useCase.execute({ userId: 'u1', listId: 1, classroomId: 1 }))
      .rejects.toThrow(RecordNotFoundException);
  });

  it('should throw UnauthorizedAccessError if list belongs to another user', async () => {
    prismaMock.studentList.findUnique.mockResolvedValue({ userId: 'u2' } as any);

    await expect(useCase.execute({ userId: 'u1', listId: 1, classroomId: 1 }))
      .rejects.toThrow(UnauthorizedAccessError);
  });

  it('should create classroomList and classroomStudents successfully', async () => {
    prismaMock.studentList.findUnique.mockResolvedValue({ id: 1, userId: 'u1' } as any);
    prismaMock.classroom.findUnique.mockResolvedValue({ id: 1, userId: 'u1', type: 'UNIDAD' } as any);
    prismaMock.student.findMany.mockResolvedValue([{ id: 10 }, { id: 20 }] as any);

    const txMock = {
      classroomList: {
        create: jest.fn().mockResolvedValue({ id: 100 }),
      },
      classroomStudent: {
        createMany: jest.fn().mockResolvedValue({ count: 8 }),
      }
    };
    prismaMock.$transaction.mockImplementation(async (callback) => callback(txMock as any));

    const result = await useCase.execute({ userId: 'u1', listId: 1, classroomId: 1 });

    expect(result.id).toBe(100);
    expect(txMock.classroomList.create).toHaveBeenCalledWith({
      data: { classroomId: 1, listId: 1 }
    });
    // 2 students * 4 units = 8 records
    expect(txMock.classroomStudent.createMany).toHaveBeenCalled();
  });
});
