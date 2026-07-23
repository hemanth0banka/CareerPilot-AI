import { Request, Response, NextFunction } from "express";
import { JobService } from "../services/job.service";

const jobService = new JobService();

export class JobSyncController {
  async sync(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await jobService.syncAllJobs();

      return res.status(200).json({
        success: true,
        message: "Job synchronization completed.",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async health(req: Request, res: Response) {
    return res.status(200).json({
      success: true,
      service: "CareerPilot Job Sync Service",
      status: "Running",
      timestamp: new Date(),
    });
  }
}