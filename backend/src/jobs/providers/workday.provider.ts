import axios from "axios";
import { JobProvider, NormalizedJob } from "./provider.interface";

export class WorkdayProvider implements JobProvider {
  async fetchJobs(config: any): Promise<NormalizedJob[]> {
    const tenant = config.tenant;
    const career = config.career ?? "careers";

    const url = `https://${tenant}.wd1.myworkdayjobs.com/wday/cxs/${tenant}/${career}/jobs`;

    const { data } = await axios.post(url, {
      limit: 100,
      offset: 0,
      searchText: "",
    });

    return (data.jobPostings ?? []).map((job: any) => ({
      externalId: String(job.bulletFields?.[0] ?? job.title),
      title: job.title ?? "",
      description: "",
      location: job.locationsText ?? "",
      department: "",
      employment: "",
      salary: "",
      url: `https://${tenant}.wd1.myworkdayjobs.com${job.externalPath}`,
      postedAt: new Date(job.postedOn ?? Date.now()),
    }));
  }
}