import { Router } from "express";
import { protect } from "../middlewares/auth.middleware";
import { CoverLetterController } from "./cover-letter.controller";

const router = Router();

const controller = new CoverLetterController();

router.post(
    "/generate",
    protect,
    controller.generate.bind(controller)
);

export default router;