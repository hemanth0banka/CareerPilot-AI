import axios from "axios";
import { JobProvider} from "./provider.interface";
export interface NormalizedJob {
  externalId: string;
  title: string;
  description: string;
  location: string;
  department: string;
  employment: string;
  salary: string;
  url: string;
  postedAt: Date;
}

export class GreenhouseProvider implements JobProvider {
  async fetchJobs(config: any): Promise<NormalizedJob[]> {
    const boardToken = config.boardToken;

    const { data } = await axios.get(
      `https://boards-api.greenhouse.io/v1/boards/${boardToken}/jobs`
    );

    return data.jobs.map((job: any) => ({
      externalId: String(job.id),
      title: job.title ?? "",
      description: job.content ?? "",
      location: job.location?.name ?? "",
      department: job.departments?.[0]?.name ?? "",
      employment: "",
      salary: "",
      url: job.absolute_url,
      postedAt: new Date(job.updated_at ?? job.created_at ?? Date.now()),
    }));
  }
}