import fs from "node:fs";
import multer from "multer";
import { Prisma } from "@prisma/client";
import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

export const notFound = (req, _res, next) => {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};

// Every error ends here and leaves as { success: false, message, details? }.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, _next) => {
  // A file uploaded with a request that then failed is useless; remove it.
  if (req.file?.path) fs.unlink(req.file.path, () => {});

  let status = 500;
  let message = "Something went wrong";
  let details;

  if (err instanceof ApiError) {
    status = err.statusCode;
    message = err.message;
    details = err.details;
  } else if (err instanceof multer.MulterError) {
    status = 400;
    message = err.code === "LIMIT_FILE_SIZE" ? `File is larger than ${env.MAX_UPLOAD_MB} MB` : err.message;
  } else if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
    status = 409;
    const field = [].concat(err.meta?.target || []).join(", ");
    message = `A record with this ${field || "value"} already exists`;
  } else if (err?.type === "entity.parse.failed") {
    status = 400;
    message = "Malformed JSON body";
  }

  if (status >= 500) console.error(err);

  res.status(status).json({
    success: false,
    message,
    ...(details && { details }),
    ...(!env.isProduction && status >= 500 && { stack: err.stack }),
  });
};
