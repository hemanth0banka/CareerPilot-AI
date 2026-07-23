import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export class ResumeService {
  async saveResume(userId: string, fileName: string, fileUrl: string) {
    return prisma.resume.upsert({
      where: {
        userId,
      },
      update: {
        fileName,
        fileUrl,
      },
      create: {
        userId,
        fileName,
        fileUrl,
      },
    });
  }

  async getResume(userId: string) {
    return prisma.resume.findUnique({
      where: {
        userId,
      },
    });
  }

  async deleteResume(userId: string) {
    return prisma.resume.delete({
      where: {
        userId,
      },
    });
  }
}