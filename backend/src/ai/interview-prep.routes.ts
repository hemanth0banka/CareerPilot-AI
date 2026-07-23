import { Router } from "express";
import { InterviewPrepController } from "./interview-prep.controller";
import { authenticate } from "../middleware/auth.middleware";

const router = Router();
const controller = new InterviewPrepController();

router.use(authenticate);

router.get("/", controller.getQuestions);

export default router;