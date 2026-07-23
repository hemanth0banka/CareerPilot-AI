import { Router } from "express";
import { SavedJobController } from "../controllers/saved-job.controller";
import { protect } from "../../middleware/auth.middleware";

const router = Router();
const controller = new SavedJobController();

router.post("/:jobId", protect, controller.save);

router.get("/", protect, controller.getAll);

router.delete("/:jobId", protect, controller.remove);

export default router;