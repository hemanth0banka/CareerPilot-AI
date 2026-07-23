import { Router } from "express";
import { ApplicationController } from "../controllers/application.controller";
import { protect } from "../../middleware/auth.middleware";

const router = Router();
const controller = new ApplicationController();

router.post("/", protect, controller.createApplication);

router.get("/", protect, controller.getApplications);


router.patch("/:id", protect, controller.updateApplication);

router.delete("/:id", protect, controller.deleteApplication);

export default router;