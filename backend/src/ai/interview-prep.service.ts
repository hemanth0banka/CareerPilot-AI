import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export interface InterviewQuestion {
  category: string;
  question: string;
}

export class InterviewPrepService {
  async generate(userId: string): Promise<InterviewQuestion[]> {
    const resume = await prisma.resume.findUnique({
      where: {
        userId,
      },
    });

    if (!resume) {
      throw new Error("Resume not found.");
    }

    const skills = (resume.skills as string[]) || [];

    const questions: InterviewQuestion[] = [];

    skills.forEach((skill) => {
      questions.push({
        category: skill,
        question: `Explain your experience with ${skill}.`,
      });

      questions.push({
        category: skill,
        question: `What are the advantages and disadvantages of using ${skill}?`,
      });

      questions.push({
        category: skill,
        question: `Describe a project where you used ${skill}.`,
      });
    });

    return questions;
  }
}