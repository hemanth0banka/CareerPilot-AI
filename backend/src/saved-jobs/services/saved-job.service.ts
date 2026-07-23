import prisma from "../../lib/prisma";

export class SavedJobService {
  async saveJob(userId: string, jobId: string) {
    return prisma.savedJob.create({
      data: {
        userId,
        jobId,
      },
    });
  }

  async getSavedJobs(userId: string) {
    return prisma.savedJob.findMany({
      where: {
        userId,
      },
      include: {
        job: {
          include: {
            company: true,
          },
        },
      },
    });
  }

  async removeSavedJob(userId: string, jobId: string) {
    return prisma.savedJob.delete({
      where: {
        userId_jobId: {
          userId,
          jobId,
        },
      },
    });
  }
}