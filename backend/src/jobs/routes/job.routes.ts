import { validate } from "../../middleware/validate.middleware";
import { jobQuerySchema } from "../../validators/job.validator";

import { Router } from "express";
import { JobController } from "../controllers/job.controller";

const router = Router();
const controller = new JobController();

router.get(
  "/",
  validate(jobQuerySchema),
  controller.getJobs
);

export default router;