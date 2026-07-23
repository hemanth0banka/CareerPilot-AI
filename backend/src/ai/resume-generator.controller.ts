import { Response } from "express";
import { AuthRequest } from "../types/auth";
import { ResumeGeneratorService } from "./resume-generator.service";

const service = new ResumeGeneratorService();

export class ResumeGeneratorController {
    async generate(req: AuthRequest, res: Response) {
        try {
            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized",
                });
            }

            const userId = req.user.id;
            const { jobId } = req.body;

            const resume = await service.generate(userId, jobId);

            return res.status(201).json({
                success: true,
                message: "Resume generated successfully",
                data: resume,
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    }
}