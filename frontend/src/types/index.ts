export interface Company {
  id: string;
  name: string;
}

export interface Job {
  id: string;
  title: string;
  location: string;
  description: string;
  company: Company;
}

export interface Application {
  id: string;
  status: string;
  appliedAt: string;
  job: Job;
}

export interface Resume {
  id: string;
  companyName?: string;
  jobTitle?: string;
  atsScore?: number;
  createdAt: string;
}