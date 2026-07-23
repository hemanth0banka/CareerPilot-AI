import { Router } from "express";
import { ResumeController } from "./resume.controller";
import { resumeUpload } from "./upload.middleware";
import { protect } from "../middleware/auth.middleware";

const router = Router();
const controller = new ResumeController();

router.use(protect);

router.post(
  "/",
  resumeUpload.single("resume"),
  controller.upload
);

router.get("/", controller.get);

router.delete("/", controller.delete);

export default router;