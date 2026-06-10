import { Router } from "express";
import { upload } from "../../middleware/upload.middleware";
import { uploadCampaignImage } from "./upload.controller";

const router = Router();

router.post("/campaign-image", upload.single("image"), uploadCampaignImage);

export default router;
