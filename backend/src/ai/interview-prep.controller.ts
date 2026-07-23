import { Response } from "express";
import { InterviewPrepService } from "./interview-prep.service";
import { AuthRequest } from "../middleware/auth.middleware";

const service = new InterviewPrepService();

export class InterviewPrepController {
  async getQuestions(req: AuthRequest, res: Response) {
    try {
      const questions = await service.generate(req.user!.id);

      return res.status(200).json({
        success: true,
        total: questions.length,
        data: questions,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}