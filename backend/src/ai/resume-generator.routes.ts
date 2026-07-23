import { Router } from "express";
import { ResumeGeneratorController } from "./resume-generator.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();

const controller = new ResumeGeneratorController();

router.post(
  "/generate",
  protect,
  controller.generate.bind(controller)
);

export default router;