import axios from "axios";
import { JobProvider, NormalizedJob } from "./provider.interface";

export class AmazonProvider implements JobProvider {
  async fetchJobs(config: any): Promise<NormalizedJob[]> {
    const url = config.url;

    const { data } = await axios.get(url);

    const jobs = data.jobs ?? data;

    return jobs.map((job: any) => ({
      externalId: String(job.jobId ?? job.id),
      title: job.title ?? "",
      description: job.description ?? "",
      location: job.location ?? "",
      department: job.businessCategory ?? "",
      employment: job.employmentType ?? "",
      salary: "",
      url: job.jobPath
        ? `https://www.amazon.jobs${job.jobPath}`
        : job.url,
      postedAt: new Date(job.postedDate ?? Date.now()),
    }));
  }
}