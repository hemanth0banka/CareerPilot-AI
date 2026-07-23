import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export interface ATSReport {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  recommendations: string[];
}

export class ATSScoreService {
  async generate(userId: string): Promise<ATSReport> {
    const resume = await prisma.resume.findUnique({
      where: {
        userId,
      },
    });

    if (!resume) {
      throw new Error("Resume not found.");
    }

    const skills = (resume.skills as string[]) || [];

    const jobs = await prisma.job.findMany();

    const requiredSkills = new Set<string>();

    jobs.forEach((job) => {
      (job.description || "")
        .toLowerCase()
        .split(/[^a-zA-Z0-9+#.]+/)
        .forEach((word) => {
          if (word.length > 2) {
            requiredSkills.add(word);
          }
        });
    });

    const matchedSkills = skills.filter((skill) =>
      requiredSkills.has(skill.toLowerCase())
    );

    const missingSkills = [...requiredSkills].filter(
      (skill) =>
        !skills.some(
          (resumeSkill) =>
            resumeSkill.toLowerCase() === skill.toLowerCase()
        )
    );

    const score =
      skills.length === 0
        ? 0
        : Math.min(
            100,
            Math.round((matchedSkills.length / skills.length) * 100)
          );

    const recommendations: string[] = [];

    if (score < 60)
      recommendations.push("Add more relevant technical skills.");

    if (missingSkills.length > 0)
      recommendations.push(
        `Consider learning: ${missingSkills
          .slice(0, 10)
          .join(", ")}`
      );

    if (score >= 90)
      recommendations.push("Excellent ATS compatibility.");

    return {
      score,
      matchedSkills,
      missingSkills: missingSkills.slice(0, 20),
      recommendations,
    };
  }
}