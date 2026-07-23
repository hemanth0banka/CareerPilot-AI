import { Router } from "express";
import { AIMatchingController } from "./ai-matching.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();
const controller = new AIMatchingController();

router.use(protect);

router.get("/", controller.getMatches);

export default router;