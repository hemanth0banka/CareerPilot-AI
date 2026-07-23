import { Response } from "express";
import { ATSScoreService } from "./ats-score.service";
import { AuthRequest } from "../middleware/auth.middleware";

const service = new ATSScoreService();

export class ATSScoreController {
  async getScore(req: AuthRequest, res: Response) {
    try {
      const report = await service.generate(req.user!.id);

      return res.status(200).json({
        success: true,
        data: report,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}