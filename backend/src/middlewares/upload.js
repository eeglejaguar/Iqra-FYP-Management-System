import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import multer from "multer";
import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

const ALLOWED = {
  avatar: {
    exts: [".jpg", ".jpeg", ".png", ".webp"],
    mimes: ["image/jpeg", "image/png", "image/webp"],
  },
  document: {
    exts: [".pdf", ".doc", ".docx", ".zip"],
    mimes: [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/zip",
      "application/x-zip-compressed",
    ],
  },
};

/**
 * Multer instance that stores files in <UPLOAD_DIR>/<folder>/ with a random
 * name (the original name is kept in the DB only). kind: "avatar" | "document".
 */
export const uploader = (folder, kind) => {
  const dir = path.join(env.UPLOAD_DIR, folder);
  fs.mkdirSync(dir, { recursive: true });

  return multer({
    storage: multer.diskStorage({
      destination: dir,
      filename: (_req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        cb(null, `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${ext}`);
      },
    }),
    limits: { fileSize: env.MAX_UPLOAD_MB * 1024 * 1024, files: 1 },
    fileFilter: (_req, file, cb) => {
      const rule = ALLOWED[kind];
      const ext = path.extname(file.originalname).toLowerCase();
      if (rule.exts.includes(ext) && rule.mimes.includes(file.mimetype)) return cb(null, true);
      cb(ApiError.badRequest(`Only ${rule.exts.join(", ")} files are allowed`));
    },
  });
};
