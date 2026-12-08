import { prisma } from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";
import { verifyAccessToken } from "../utils/jwt.js";

/** Requires a valid `Authorization: Bearer <token>` header. Sets req.user. */
export const authenticate = async (req, _res, next) => {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");
  if (scheme !== "Bearer" || !token) throw ApiError.unauthorized();

  let payload;
  try {
    payload = verifyAccessToken(token);
  } catch {
    throw ApiError.unauthorized("Session expired, please log in again");
  }

  const user = await prisma.user.findUnique({ where: { id: Number(payload.sub) } });
  if (!user || user.status !== "APPROVED") {
    throw ApiError.unauthorized("Account is not active");
  }

  req.user = user;
  next();
};

/** Restrict a route to some roles, e.g. authorize("ADMIN"). Use after authenticate. */
export const authorize =
  (...roles) =>
  (req, _res, next) => {
    if (!roles.includes(req.user?.role)) throw ApiError.forbidden();
    next();
  };
