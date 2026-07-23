import { PrismaClient } from "@prisma/client";
import { EmbeddingService } from "./embedding.service";

const prisma = new PrismaClient();
const embeddingService = new EmbeddingService();

export interface SemanticMatch {
  jobId: string;
  title: string;
  company: string;
  similarity: number;
  url: string;
}

export class SemanticMatchingService {
  async match(userId: string): Promise<SemanticMatch[]> {
    const resume = await prisma.resume.findUnique({
      where: {
        userId,
      },
    });

    if (!resume) {
      throw new Error("Resume not found.");
    }

    const jobs = await prisma.job.findMany({
      include: {
        company: true,
      },
    });

    const resumeText = resume.rawText ?? "";

    const resumeEmbedding =
      await embeddingService.generateEmbedding(resumeText);

    const results: SemanticMatch[] = [];

    for (const job of jobs) {
      const text = `
${job.title}

${job.description ?? ""}

${job.department ?? ""}

${job.location ?? ""}
`;

      const jobEmbedding =
        await embeddingService.generateEmbedding(text);

      const similarity =
        embeddingService.cosineSimilarity(
          resumeEmbedding,
          jobEmbedding
        );

      results.push({
        jobId: job.id,
        title: job.title,
        company: job.company.name,
        similarity,
        url: job.url,
      });
    }

    results.sort((a, b) => b.similarity - a.similarity);

    return results;
  }
}