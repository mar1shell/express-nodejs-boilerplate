import { rateLimit } from "express-rate-limit";
import type { RateLimiterArgs } from "../types/index.js";

const rateLimiter = ({
  message = null,
  windowS = 60,
  limit = 100,
}: RateLimiterArgs) =>
  rateLimit({
    windowMs: 1000 * windowS,
    limit,
    handler: async (req, res, next, options) => {
      res.status(options.statusCode).json({
        success: false,
        message:
          message ??
          `Too many request attempts from this IP, please try again after a ${windowS} second pause`,
      });
    },
    legacyHeaders: false,
    standardHeaders: true,
  });

const basicRateLimiter = rateLimiter({});

const authRateLimiter = rateLimiter({ limit: 5 });

export { authRateLimiter, basicRateLimiter };
