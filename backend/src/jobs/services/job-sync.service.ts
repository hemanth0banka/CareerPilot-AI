import prisma from "../../lib/prisma";
import { ProviderFactory } from "../providers/provider.factory";

export class JobSyncService {
    async syncJobs() {
        const companies = await prisma.company.findMany({
            where: {
                enabled: true,
            },
        });

        let totalJobs = 0;

        for (const company of companies) {
            try {
                const provider = ProviderFactory.get(company.provider);
                const jobs = await provider.fetchJobs(company);

                for (const job of jobs) {
                    await prisma.job.upsert({
                        where: {
                            url: job.url,
                        },
                        update: {
                            title: job.title,
                            location: job.location,
                            source: company.provider,
                        },
                        create: {
                            title: job.title,
                            location: job.location,
                            url: job.url,
                            source: company.provider,   // <-- add this
                            companyId: company.id,
                        },
                    });
                }

                totalJobs += jobs.length;

                console.log(`${company.name}: ${jobs.length} jobs`);
            } catch (err) {
                console.error(company.name, err);
            }
        }

        console.log(`Synced ${totalJobs} jobs`);
    }
}