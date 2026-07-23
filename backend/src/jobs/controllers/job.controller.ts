import { Request, Response } from "express";
import { JobService } from "../services/job.service";
import { asyncHandler } from "../../utils/async-handler";
const service = new JobService();

export class JobController {
  getJobs = asyncHandler(async (req: Request, res: Response) => {
    const jobs = await service.getJobs(req.query);

    res.json({
      success: true,
      ...jobs,
    });
  });
}