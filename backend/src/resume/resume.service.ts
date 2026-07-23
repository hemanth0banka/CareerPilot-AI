import { PrismaClient } from "@prisma/client";
import { ResumeParserService } from "./resume-parser.service";
import { exportResume } from "../utils/resume-export";
import {
  GeminiParserService,
  ParsedResume,
} from "./gemini-parser.service";

const prisma = new PrismaClient();

const parser = new ResumeParserService();
const gemini = new GeminiParserService();

export class ResumeService {
  async uploadResume(userId: string, file: Express.Multer.File) {
    const rawText = await parser.extractText(file.path);

    const parsed: ParsedResume = await gemini.parseResume(rawText);

    const resume = await prisma.resume.upsert({
      where: {
        userId,
      },
      update: {
        fileName: file.originalname,
        fileUrl: file.path,
        rawText,

        skills: parsed.skills,
        experience: parsed.experience,
        education: parsed.education,
        projects: parsed.projects,
      },
      create: {
        userId,

        fileName: file.originalname,
        fileUrl: file.path,
        rawText,

        skills: parsed.skills,
        experience: parsed.experience,
        education: parsed.education,
        projects: parsed.projects,
      },
    });

    return resume;
  }

  async getResume(userId: string) {
    return prisma.resume.findUnique({
      where: {
        userId,
      },
    });
  }

  async deleteResume(userId: string) {
    return prisma.resume.delete({
      where: {
        userId,
      },
    });
  }
}