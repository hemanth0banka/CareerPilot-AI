import { Router } from "express";
import { JobSyncController } from "../controllers/job-sync.controller";

const router = Router();
const controller = new JobSyncController();

/**
 * Sync all companies manually
 */
router.post("/sync", controller.sync.bind(controller));

/**
 * Health check
 */
router.get("/health", controller.health.bind(controller));

export default router;