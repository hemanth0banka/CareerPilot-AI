import { PrismaClient } from "@prisma/client";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "../config/env";

const prisma = new PrismaClient();

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
});

export class CoverLetterService {

    async generate(userId: string, jobId: string) {

        const resume = await prisma.resume.findUnique({
            where: {
                userId,
            },
        });

        if (!resume)
            throw new Error("Resume not found");

        const job = await prisma.job.findUnique({
            where: {
                id: jobId,
            },
            include: {
                company: true,
            },
        });

        if (!job)
            throw new Error("Job not found");

        const prompt = `
You are a professional career coach.

Create a professional one-page cover letter.

Rules:

- Use only the information from the resume.
- Never invent experience.
- Never invent skills.
- Mention the company name.
- Mention the job title.
- Keep it concise.
- Return only the cover letter.

Resume:

${resume.rawText}

Job:

${job.description}
`;

        const result = await model.generateContent(prompt);

        return {
            company: job.company.name,
            title: job.title,
            coverLetter: result.response.text(),
        };
    }

}