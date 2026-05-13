-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Status" AS ENUM ('ACTIVE', 'BANNED', 'DELETED', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "Grade" AS ENUM ('PRIMERO', 'SEGUNDO', 'TERCERO', 'CUARTO', 'QUINTO', 'SEXTO');

-- CreateEnum
CREATE TYPE "Section" AS ENUM ('A', 'B', 'C', 'D', 'E', 'F', 'G');

-- CreateEnum
CREATE TYPE "Level" AS ENUM ('PRIMARIA', 'BASICO');

-- CreateEnum
CREATE TYPE "ClassroomType" AS ENUM ('UNIDAD', 'SEMESTRE', 'TRIMESTRE');

-- CreateEnum
CREATE TYPE "ActivityType" AS ENUM ('DECLARATIVO', 'PROCEDIMENTAL', 'ACTITUDINAL');

-- CreateEnum
CREATE TYPE "ActivitySubType" AS ENUM ('TAREA', 'CORTO', 'PARCIAL', 'EXAMEN', 'PROYECTO');

-- CreateTable
CREATE TABLE "student_lists" (
    "id" SERIAL NOT NULL,
    "userId" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "recordDate" DATE NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'ACTIVE',
    "grade" "Grade" NOT NULL,
    "section" "Section" NOT NULL,
    "level" "Level" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "student_lists_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "students" (
    "id" SERIAL NOT NULL,
    "userId" UUID NOT NULL,
    "firstName" VARCHAR(200) NOT NULL,
    "lastName" VARCHAR(200) NOT NULL,
    "code" VARCHAR(50) NOT NULL,
    "listId" INTEGER NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'ACTIVE',
    "birthday" DATE,
    "motherNumber" VARCHAR(50),
    "fatherNumber" VARCHAR(50),
    "phoneNumber" VARCHAR(50),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "students_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "classrooms" (
    "id" SERIAL NOT NULL,
    "userId" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "type" "ClassroomType" NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'ACTIVE',
    "recordDate" DATE NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "classrooms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "classroom_lists" (
    "id" SERIAL NOT NULL,
    "classroomId" INTEGER NOT NULL,
    "listId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "classroom_lists_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "classroom_students" (
    "id" SERIAL NOT NULL,
    "studentId" INTEGER NOT NULL,
    "classroomListId" INTEGER NOT NULL,
    "unitNumber" INTEGER NOT NULL,
    "qualification" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "classroom_students_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "activity_classes" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "date" DATE NOT NULL,
    "qualification" DOUBLE PRECISION NOT NULL,
    "classroomListId" INTEGER NOT NULL,
    "type" "ActivityType" NOT NULL,
    "subType" "ActivitySubType" NOT NULL,
    "ref" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "activity_classes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "activity_students" (
    "id" SERIAL NOT NULL,
    "classroomStudentId" INTEGER NOT NULL,
    "activityClassId" INTEGER NOT NULL,
    "declarativeQualification" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    "attitudinalQualification" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    "proceduralQualification" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "activity_students_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "students" ADD CONSTRAINT "students_listId_fkey" FOREIGN KEY ("listId") REFERENCES "student_lists"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "classroom_lists" ADD CONSTRAINT "classroom_lists_classroomId_fkey" FOREIGN KEY ("classroomId") REFERENCES "classrooms"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "classroom_lists" ADD CONSTRAINT "classroom_lists_listId_fkey" FOREIGN KEY ("listId") REFERENCES "student_lists"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "classroom_students" ADD CONSTRAINT "classroom_students_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "classroom_students" ADD CONSTRAINT "classroom_students_classroomListId_fkey" FOREIGN KEY ("classroomListId") REFERENCES "classroom_lists"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activity_classes" ADD CONSTRAINT "activity_classes_classroomListId_fkey" FOREIGN KEY ("classroomListId") REFERENCES "classroom_lists"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activity_students" ADD CONSTRAINT "activity_students_classroomStudentId_fkey" FOREIGN KEY ("classroomStudentId") REFERENCES "classroom_students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activity_students" ADD CONSTRAINT "activity_students_activityClassId_fkey" FOREIGN KEY ("activityClassId") REFERENCES "activity_classes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

