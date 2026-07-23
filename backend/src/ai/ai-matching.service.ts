import { PrismaClient, Job } from "@prisma/client";

const prisma = new PrismaClient();

export interface MatchResult {
  job: Job;
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
}

export class AIMatchingService {
  async matchJobs(
    userId: string
  ): Promise<MatchResult[]> {
    const resume = await prisma.resume.findUnique({
      where: {
        userId,
      },
    });

    if (!resume) {
      throw new Error("Resume not found.");
    }

    const resumeSkills: string[] = (resume.skills as string[]) || [];

    const jobs = await prisma.job.findMany();

    const matches: MatchResult[] = jobs.map((job) => {
      const description = (
        job.description || ""
      ).toLowerCase();

      const matchedSkills = resumeSkills.filter((skill) =>
        description.includes(skill.toLowerCase())
      );

      const missingSkills = resumeSkills.filter(
        (skill) =>
          !description.includes(skill.toLowerCase())
      );

      const score =
        resumeSkills.length === 0
          ? 0
          : Math.round(
              (matchedSkills.length / resumeSkills.length) *
                100
            );

      return {
        job,
        score,
        matchedSkills,
        missingSkills,
      };
    });

    return matches.sort((a, b) => b.score - a.score);
  }
}