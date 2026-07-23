import { Response } from "express";
import { AuthRequest } from "../types/auth";
import { ResumeManagementService } from "./resume-management.service";

const service = new ResumeManagementService();

export class ResumeManagementController {

    async getAll(req: AuthRequest, res: Response) {

        if (!req.user)
            return res.status(401).json({
                message: "Unauthorized",
            });

        const resumes = await service.getAll(req.user.id);

        res.json(resumes);

    }

    async getOne(req: AuthRequest, res: Response) {

        if (!req.user)
            return res.status(401).json({
                message: "Unauthorized",
            });

        const resume = await service.getOne(
            req.user.id,
            req.params.id
        );

        res.json(resume);

    }

    async delete(req: AuthRequest, res: Response) {

        if (!req.user)
            return res.status(401).json({
                message: "Unauthorized",
            });

        const result = await service.delete(
            req.user.id,
            req.params.id
        );

        res.json(result);

    }

    async pdf(req: AuthRequest, res: Response) {

        const path = await service.pdf(req.params.id);

        res.download(path);

    }

    async docx(req: AuthRequest, res: Response) {

        const path = await service.docx(req.params.id);

        res.download(path);

    }

}