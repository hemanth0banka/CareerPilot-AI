import { Response } from "express";
import { AuthRequest } from "../types/auth";
import { CoverLetterService } from "./cover-letter.service";

const service = new CoverLetterService();

export class CoverLetterController {

    async generate(req: AuthRequest, res: Response) {

        try {

            if (!req.user) {
                return res.status(401).json({
                    message: "Unauthorized",
                });
            }

            const { jobId } = req.body;

            const result = await service.generate(
                req.user.id,
                jobId
            );

            res.json(result);

        } catch (err: any) {

            res.status(500).json({
                message: err.message,
            });

        }

    }

}