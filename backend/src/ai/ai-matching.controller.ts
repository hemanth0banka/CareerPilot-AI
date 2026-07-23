import { Response } from "express";
import { AIMatchingService } from "./ai-matching.service";
import { AuthRequest } from "../middleware/auth.middleware";

const service = new AIMatchingService();

export class AIMatchingController {
  async getMatches(req: AuthRequest, res: Response) {
    try {
      const matches = await service.matchJobs(req.user!.id);

      return res.status(200).json({
        success: true,
        total: matches.length,
        data: matches,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}