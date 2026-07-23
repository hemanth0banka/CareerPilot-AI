import { Router } from "express";
import { protect } from "../middleware/auth.middleware";
import { ResumeManagementController } from "./resume-management.controller";

const router = Router();

const controller = new ResumeManagementController();

router.get(
    "/generated",
    protect,
    controller.getAll.bind(controller)
);

router.get(
    "/generated/:id",
    protect,
    controller.getOne.bind(controller)
);

router.delete(
    "/generated/:id",
    protect,
    controller.delete.bind(controller)
);

router.get(
    "/generated/:id/download/pdf",
    protect,
    controller.pdf.bind(controller)
);

router.get(
    "/generated/:id/download/docx",
    protect,
    controller.docx.bind(controller)
);

export default router;