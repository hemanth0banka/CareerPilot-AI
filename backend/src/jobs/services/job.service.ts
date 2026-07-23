import { PrismaClient, Company } from "@prisma/client";
import { ProviderFactory } from "../providers/provider.factory";

const prisma = new PrismaClient();

export class JobService {
  async syncAllJobs() {
    const companies = await prisma.company.findMany({
      where: {
        enabled: true,
      },
    });

    let totalInserted = 0;
    const result: any[] = [];

    for (const company of companies) {
      try {
        const provider = ProviderFactory.getProvider(company);

        const jobs = await provider.fetchJobs(company.config as any);

        let inserted = 0;

        for (const job of jobs) {
          await prisma.job.upsert({
            where: {
              companyId_externalId: {
                companyId: company.id,
                externalId: job.externalId,
              },
            },
            update: {
              title: job.title,
              description: job.description,
              location: job.location,
              department: job.department,
              employment: job.employment,
              salary: job.salary,
              url: job.url,
              postedAt: job.postedAt,
            },
            create: {
              companyId: company.id,
              externalId: job.externalId,
              title: job.title,
              description: job.description,
              location: job.location,
              department: job.department,
              employment: job.employment,
              salary: job.salary,
              url: job.url,
              postedAt: job.postedAt,
            },
          });

          inserted++;
        }

        await prisma.company.update({
          where: {
            id: company.id,
          },
          data: {
            lastSyncedAt: new Date(),
          },
        });

        totalInserted += inserted;

        result.push({
          company: company.name,
          provider: company.provider,
          jobs: inserted,
          status: "success",
        });
      } catch (error: any) {
        result.push({
          company: company.name,
          provider: company.provider,
          jobs: 0,
          status: "failed",
          error: error.message,
        });
      }
    }

    return {
      totalCompanies: companies.length,
      totalJobs: totalInserted,
      result,
    };
  }
}