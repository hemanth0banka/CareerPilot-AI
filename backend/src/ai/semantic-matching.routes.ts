import { Router } from "express";
import { SemanticMatchingController } from "./semantic-matching.controller";
import { protect } from "../middleware/auth.middleware";

const router = Router();
const controller = new SemanticMatchingController();

router.use(protect);

router.get("/", controller.getMatches);

export default router;