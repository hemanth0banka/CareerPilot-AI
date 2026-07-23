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

export interface JobProvider {
  fetchJobs(config: any): Promise<NormalizedJob[]>;
}