import { Router } from "express";
import { CompanySyncController } from "./company-sync.controller";

const router = Router();
const controller = new CompanySyncController();

router.post("/sync", controller.sync);

export default router;