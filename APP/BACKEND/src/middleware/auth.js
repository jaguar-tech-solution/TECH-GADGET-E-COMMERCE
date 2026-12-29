import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error("FATAL CONFIGURATION ERROR: JWT_SECRET missing or too short (min 32 chars)");
}

export class AppError extends Error {
  constructor(message, statusCode, code) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

const extractToken = (req) => {
   console.log("Parsed cookies:", req.cookies);
  console.log("Raw cookie header:", req.headers.cookies);
   // Prioritize the HttpOnly cookie for browser clients
   if(req.cookies?.token ) return req.cookies.token;
     // fallback for non-browser clients (remove if strictly browser-only)
  const header = req.headers.authorization;
  const match = header?.match(/^Bearer\s+(.+)$/i);
  if (match) return match[1].trim();
  return req.cookies?.token;
};

/**
 * True only if `claim` is an array containing EVERY item in `required`.
 * Using a Set gives O(1) lookups and keeps the check readable.
 */
const hasClaims = (claim, required) => {
  if (!Array.isArray(claim)) return false;

  const owned = new Set(claim);

  return required.every((item) => owned.has(item))
};


/** True if `claim` contains AT LEAST ONE item from `candidates`. */
const hasAnyClaim = (claim, candidate) => Array.isArray(claim) && candidate.some((item) => claim.includes(item))

//Authenticate JWT Token from Header or Cookie
export const authenticate = (req, res, next) => {
  const token = extractToken(req);
  if (!token) {
    return next(new AppError("Authentication token missing.", 401, "UNAUTHORIZED"));
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET, { algorithms: ["HS256"] });
    next();
  } catch (error) {

      console.log("JWT verify failed:", error.name, "-", error.message);

    if (error.name === "TokenExpiredError") {
      return next(new AppError("Token Has Expired", 401, "TOKEN_EXPIRED"))
    }
    next(new AppError("Invalid token.", 401, "INVALID_TOKEN"));
  }
};

/**
 * Guard: if `authenticate` was forgotten or misordered, `req.user` is
 * undefined. Treat that as 401 (not authenticated) rather than 403, because
 * the real problem is that we don't know who the caller is.
 */
const ensureAuthenticated = (req, next) => {
  if (!req.user) {
    next(new AppError("Authentication required", 401, "UNAUTHORIZED"))
    return false;
  }
  return true
}


//Authorize by permission
/**
 * Require ALL of the listed permissions.
 *   requirePermission("posts:delete")
 *   requirePermission("posts:read", "posts:write")   // needs both
 */
export const requirePermission = (...permission) => (req, res, next) => {
  if (!ensureAuthenticated(req, next)) return;
  if (!hasClaims(req.user.permission, permission)) {
    return next(new AppError("You lack permission to perform this action", 403, "FORBIDDEN"))
  }

  next()
};

//authorized by role
/**
 * Require ALL of the listed roles.
 *   requireRole("admin")
 */
export const requireRole = (...roles) => (req, res, next) => {

  if (!ensureAuthenticated(req, next)) return;

  if (!hasClaims(req.user.roles, roles)) {
    return next(new AppError(
      `Access denied. Requires ${roles.join(" and ")} role.`,
      403,
      "FORBIDDEN"
    ))
  }

  next();
};

/**
 * Require AT LEAST ONE of the listed roles.
 *   requireAnyRole("admin", "moderator")
 */
export const requireAnyRole =
  (...roles) =>
    (req, res, next) => {
      if (!ensureAuthenticated(req, next)) return;

      if (!hasAnyClaim(req.user.roles, roles)) {
        return next(
          new AppError(
            `Access denied. Requires one of: ${roles.join(", ")}.`,
            403,
            "FORBIDDEN"
          )
        );
      }
      next();
    };
