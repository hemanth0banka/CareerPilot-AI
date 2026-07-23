import { Response } from "express";
import { SemanticMatchingService } from "./semantic-matching.service";
import { AuthRequest } from "../middleware/auth.middleware";

const service = new SemanticMatchingService();

export class SemanticMatchingController {
  async getMatches(req: AuthRequest, res: Response) {
    try {
      const matches = await service.match(req.user!.id);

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