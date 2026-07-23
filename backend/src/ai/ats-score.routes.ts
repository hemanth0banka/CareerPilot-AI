import { Router } from "express";
import { ATSScoreController } from "./ats-score.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();
const controller = new ATSScoreController();

router.use(protect);

router.get("/", controller.getScore);

export default router;