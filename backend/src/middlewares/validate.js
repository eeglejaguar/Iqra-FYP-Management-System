import { ApiError } from "../utils/ApiError.js";

/**
 * Validate req.body / req.query / req.params against Zod schemas.
 * Parsed (coerced, trimmed) values replace the originals.
 *   router.post("/", validate({ body: createSchema }), controller)
 */
export const validate = (schemas) => (req, _res, next) => {
  for (const part of ["body", "query", "params"]) {
    if (!schemas[part]) continue;
    const result = schemas[part].safeParse(req[part] ?? {});
    if (!result.success) {
      const details = result.error.issues.map((i) => ({
        field: i.path.join("."),
        message: i.message,
      }));
      throw ApiError.badRequest(details[0]?.message || "Invalid input", details);
    }
    // Express 5 makes req.query a getter, so store parsed values separately.
    req.valid = { ...(req.valid || {}), [part]: result.data };
  }
  next();
};
