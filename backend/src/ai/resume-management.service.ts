import { PrismaClient } from "@prisma/client";
import fs from "fs";

const prisma = new PrismaClient();

export class ResumeManagementService {

    async getAll(userId: string) {

        return prisma.generatedResume.findMany({

            where: {
                userId,
            },

            orderBy: {
                createdAt: "desc",
            },
        });

    }

    async getOne(userId: string, id: string) {

        const resume = await prisma.generatedResume.findFirst({

            where: {
                id,
                userId,
            },

        });

        if (!resume)
            throw new Error("Resume not found");

        return resume;

    }

    async delete(userId: string, id: string) {

        const resume = await prisma.generatedResume.findFirst({

            where: {
                id,
                userId,
            },

        });

        if (!resume)
            throw new Error("Resume not found");

        await prisma.generatedResume.delete({

            where: {
                id,
            },

        });

        return {
            message: "Resume deleted successfully",
        };

    }

    async pdf(id: string) {

        return `generated-resumes/${id}.pdf`;

    }

    async docx(id: string) {

        return `generated-resumes/${id}.docx`;

    }

}