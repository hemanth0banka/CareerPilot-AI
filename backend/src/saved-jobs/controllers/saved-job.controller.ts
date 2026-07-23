import { Request, Response } from "express";
import { SavedJobService } from "../services/saved-job.service";
import { AuthRequest } from "../../middleware/auth.middleware";
const service = new SavedJobService();

export class SavedJobController {
  async save(req: AuthRequest, res: Response) {
    const jobId = req.params.jobId as string;

    await service.saveJob(req.user!.id, jobId);

    res.status(201).json({
      success: true,
      message: "Job saved successfully",
    });
  }

  async getAll(req: AuthRequest, res: Response) {
    const jobs = await service.getSavedJobs(req.user!.id);

    res.json({
      success: true,
      jobs,
    });
  }

  async remove(req: AuthRequest, res: Response) {
    const jobId = req.params.jobId as string;

    await service.removeSavedJob(req.user!.id, jobId);

    res.json({
      success: true,
      message: "Job removed successfully",
    });
  }
}