import prisma from "../../lib/prisma";

export class ApplicationService {
  async createApplication(
    userId: string,
    jobId: string,
    status: string,
    notes?: string
  ) {
    const existing = await prisma.application.findUnique({
      where: {
        userId_jobId: {
          userId,
          jobId,
        },
      },
    });

    if (existing) {
      throw new Error("You have already applied for this job.");
    }

    return prisma.application.create({
      data: {
        userId,
        jobId,
        status,
        notes,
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

  async getApplications(userId: string) {
    return prisma.application.findMany({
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
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async updateApplication(
    applicationId: string,
    userId: string,
    status: string,
    notes?: string
  ) {
    const application = await prisma.application.findFirst({
      where: {
        id: applicationId,
        userId,
      },
    });

    if (!application) {
      throw new Error("Application not found.");
    }

    return prisma.application.update({
      where: {
        id: applicationId,
      },
      data: {
        status,
        notes,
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

  async deleteApplication(
    applicationId: string,
    userId: string
  ) {
    const application = await prisma.application.findFirst({
      where: {
        id: applicationId,
        userId,
      },
    });

    if (!application) {
      throw new Error("Application not found.");
    }

    await prisma.application.delete({
      where: {
        id: applicationId,
      },
    });

    return {
      message: "Application deleted successfully.",
    };
  }
}