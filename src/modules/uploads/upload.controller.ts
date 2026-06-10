import { Request, Response } from "express";
import { uploadFileService } from "./upload.service";

export const uploadCampaignImage = async (
  req: Request & { file?: Express.Multer.File },
  res: Response,
) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const data = uploadFileService(req.file);

    return res.status(200).json({
      success: true,
      message: "Image uploaded",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Upload failed",
    });
  }
};
