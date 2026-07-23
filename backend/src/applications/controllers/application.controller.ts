import { Response } from "express";
import { ApplicationService } from "../services/application.service";
import { AuthRequest } from "../../middleware/auth.middleware";
import { asyncHandler } from "../../utils/async-handler";

const service = new ApplicationService();

export class ApplicationController {
  createApplication = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { jobId, status, notes } = req.body;

    const application = await service.createApplication(
      req.user!.id,
      jobId,
      status,
      notes
    );

    res.status(201).json({
      success: true,
      data: application,
    });
  });

  getApplications = asyncHandler(async (req: AuthRequest, res: Response) => {
    const applications = await service.getApplications(req.user!.id);

    res.status(200).json({
      success: true,
      data: applications,
    });
  });

  updateApplication = asyncHandler(async (req: AuthRequest, res: Response) => {
    const { status, notes } = req.body;

    const applicationId = req.params.id as string;

    const application = await service.updateApplication(
      applicationId,
      req.user!.id,
      status,
      notes
    );

    res.status(200).json({
      success: true,
      data: application,
    });
  });

  deleteApplication = asyncHandler(async (req: AuthRequest, res: Response) => {
    const applicationId = req.params.id as string;

    const result = await service.deleteApplication(
      applicationId,
      req.user!.id
    );

    res.status(200).json({
      success: true,
      ...result,
    });
  });
}