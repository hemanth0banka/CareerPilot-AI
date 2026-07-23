import { PrismaClient } from "@prisma/client";
import { companies } from "./config/companies";

const prisma = new PrismaClient();

export class CompanySyncService {
  async syncCompanies() {
    let created = 0;
    let updated = 0;

    for (const company of companies) {
      const exists = await prisma.company.findUnique({
        where: {
          name: company.name,
        },
      });

      if (!exists) {
        await prisma.company.create({
          data: {
            name: company.name,
            provider: company.provider,
            config: company.config,
          },
        });

        created++;
      } else {
        await prisma.company.update({
          where: {
            id: exists.id,
          },
          data: {
            provider: company.provider,
            config: company.config,
            enabled: true,
          },
        });

        updated++;
      }
    }

    return {
      total: companies.length,
      created,
      updated,
    };
  }
}