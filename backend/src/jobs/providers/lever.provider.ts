import axios from "axios";
import { NormalizedJob } from "./greenhouse.provider";

export class LeverProvider {
  async fetchJobs(config: any): Promise<NormalizedJob[]> {
    const boardToken = config.boardToken;

    const { data } = await axios.get(
      `https://api.lever.co/v0/postings/${boardToken}?mode=json`
    );

    return data.map((job: any) => ({
      externalId: String(job.id),
      title: job.text ?? "",
      description: job.descriptionPlain ?? job.description ?? "",
      location: job.categories?.location ?? "",
      department: job.categories?.team ?? "",
      employment: job.categories?.commitment ?? "",
      salary: "",
      url: job.hostedUrl,
      postedAt: new Date(job.createdAt),
    }));
  }
}