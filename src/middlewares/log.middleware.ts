import type { NextFunction, Request, Response } from "express";

/**
 * Middleware to log request details.
 * It logs the HTTP method, request URL, and client IP address.
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 * @param {Function} next - The next middleware function.
 */
const logMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const method = req.method;
  const url = req.url || req.path;
  const ip =
    req.socket.remoteAddress ||
    req.ip ||
    req.headers["x-forwarded-for"] ||
    req.headers["x-real-ip"];
  console.log("############################");
  console.log(`${method} \t ${url} \t ${ip}`);

  next();
};

export default logMiddleware;
