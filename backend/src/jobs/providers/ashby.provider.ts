import axios from "axios";
import { JobProvider, NormalizedJob } from "./provider.interface";

export class AshbyProvider implements JobProvider {
  async fetchJobs(config: any): Promise<NormalizedJob[]> {
    const organization = config.organization;

    const { data } = await axios.post(
      "https://jobs.ashbyhq.com/api/non-user-graphql",
      {
        operationName: "ApiJobBoardWithTeams",
        variables: {
          organizationHostedJobsPageName: organization,
        },
        query: `
          query ApiJobBoardWithTeams($organizationHostedJobsPageName: String!) {
            jobBoard: jobBoardWithTeams(
              organizationHostedJobsPageName: $organizationHostedJobsPageName
            ) {
              teams {
                jobs {
                  id
                  title
                  employmentType
                  locationName
                  descriptionHtml
                  publishedDate
                  jobUrl
                  departmentName
                }
              }
            }
          }
        `,
      }
    );

    const jobs: NormalizedJob[] = [];

    for (const team of data.data.jobBoard.teams) {
      for (const job of team.jobs) {
        jobs.push({
          externalId: String(job.id),
          title: job.title ?? "",
          description: job.descriptionHtml ?? "",
          location: job.locationName ?? "",
          department: job.departmentName ?? "",
          employment: job.employmentType ?? "",
          salary: "",
          url: job.jobUrl,
          postedAt: new Date(job.publishedDate),
        });
      }
    }

    return jobs;
  }
}