import { Router } from "express";
import { NotificationController } from "./notification.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();
const controller = new NotificationController();

router.use(protect);

router.post("/", controller.send);

router.post("/bulk", controller.sendBulk);

export default router;