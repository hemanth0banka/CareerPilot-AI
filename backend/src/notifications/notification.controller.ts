import { Request, Response } from "express";
import {
  NotificationPayload,
  NotificationService,
} from "./notification.service";

const service = new NotificationService();

export class NotificationController {
  async send(req: Request, res: Response) {
    try {
      const payload: NotificationPayload = req.body;

      const result = await service.send(payload);

      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }

  async sendBulk(req: Request, res: Response) {
    try {
      const { userIds, title, message, type } = req.body;

      const result = await service.sendBulk(
        userIds,
        title,
        message,
        type
      );

      return res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}