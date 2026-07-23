import { Request, Response } from "express";
import { CompanySyncService } from "./company-sync.service";

const service = new CompanySyncService();

export class CompanySyncController {
  async sync(req: Request, res: Response) {
    const result = await service.syncCompanies();

    res.status(200).json({
      success: true,
      message: "Companies synchronized successfully.",
      data: result,
    });
  }
}