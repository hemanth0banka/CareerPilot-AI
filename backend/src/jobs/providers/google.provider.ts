import axios from "axios";
import { JobProvider, NormalizedJob } from "./provider.interface";

export class GoogleProvider implements JobProvider {
  async fetchJobs(config: any): Promise<NormalizedJob[]> {
    const url = config.url;

    const { data } = await axios.get(url);

    const jobs = data.jobs ?? data;

    return jobs.map((job: any) => ({
      externalId: String(job.id),
      title: job.title ?? "",
      description: job.description ?? "",
      location: job.location ?? "",
      department: job.team ?? "",
      employment: job.employmentType ?? "",
      salary: "",
      url: job.applyUrl ?? job.url,
      postedAt: new Date(job.postedDate ?? Date.now()),
    }));
  }
}