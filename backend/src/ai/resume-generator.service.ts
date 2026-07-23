import { PrismaClient } from "@prisma/client";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "../config/env";
import { exportResume } from "../utils/resume-export";
const prisma = new PrismaClient();

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
});

export class ResumeGeneratorService {
    async generate(userId: string, jobId: string) {
        const resume = await prisma.resume.findUnique({
            where: {
                userId,
            },
        });

        if (!resume) {
            throw new Error("Resume not found");
        }

        const job = await prisma.job.findUnique({
            where: {
                id: jobId,
            },
            include: {
                company: true,
            },
        });

        if (!job) {
            throw new Error("Job not found");
        }

        const prompt = `
You are an ATS Resume Expert.

MASTER RESUME

${resume.rawText}

--------------------------------------

JOB TITLE

${job.title}

COMPANY

${job.company.name}

JOB DESCRIPTION

${job.description}

--------------------------------------

Generate an ATS optimized resume.

Rules:

- Never invent experience.
- Never invent projects.
- Never invent skills.
- Reorder existing information.
- Highlight the most relevant skills.
- Rewrite bullet points using ATS keywords.
- Improve grammar.
- Keep it one page.
- Return ONLY the resume in Markdown.
`;

        const result = await model.generateContent(prompt);

        const generatedResume = result.response.text();

        const scorePrompt = `
Job Description:

${job.description}

Resume:

${generatedResume}

Give only one integer ATS score between 0 and 100.
`;

        const scoreResult = await model.generateContent(scorePrompt);

        const score = parseInt(scoreResult.response.text()) || 0;

        const savedResume = await prisma.generatedResume.create({
            data: {
                userId,
                jobId,
                title: `${job.company.name} - ${job.title}`,
                content: generatedResume,
                score,
            },
        });
        const files = await exportResume(
            generatedResume,
            savedResume.id
        );
        return {
            ...savedResume,
            pdf: files.pdfPath,
            docx: files.docxPath,
        };
    }
}