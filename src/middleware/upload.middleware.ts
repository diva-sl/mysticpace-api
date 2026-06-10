import multer from "multer";
import path from "path";
import fs from "fs";

const campaignPath = path.join(process.cwd(), "src/uploads/campaigns");

if (!fs.existsSync(campaignPath)) {
  fs.mkdirSync(campaignPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, campaignPath);
  },

  filename(req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname.replace(/\s/g, "");

    cb(null, uniqueName);
  },
});

export const upload = multer({
  storage,

  limits: {
    fileSize: 5 * 1024 * 1024,
  },

  fileFilter(req, file, cb) {
    const allowed = ["image/jpeg", "image/png", "image/webp"];

    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only jpg png webp files allowed"));
    }
  },
});
