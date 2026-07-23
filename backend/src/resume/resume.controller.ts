import { Response } from "express";
import { ResumeService } from "./resume.service";
import { AuthRequest } from "../middleware/auth.middleware";

const service = new ResumeService();

export class ResumeController {
  async upload(req: AuthRequest, res: Response) {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "Resume file is required.",
        });
      }

      const resume = await service.uploadResume(
        req.user!.id,
        req.file
      );

      return res.status(201).json({
        success: true,
        message: "Resume uploaded successfully.",
        data: resume,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async get(req: AuthRequest, res: Response) {
    try {
      const resume = await service.getResume(req.user!.id);

      return res.status(200).json({
        success: true,
        data: resume,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async delete(req: AuthRequest, res: Response) {
    try {
      await service.deleteResume(req.user!.id);

      return res.status(200).json({
        success: true,
        message: "Resume deleted successfully.",
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}