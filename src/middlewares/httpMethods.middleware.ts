import type { NextFunction, Request, Response } from "express";
import { HttpStatusCode } from "../utils/constants.js";

const VALID_HTTP_METHODS = ["GET", "POST", "PUT", "DELETE"];

/**
 * Middleware to restrict HTTP methods
 * @param {Object} req - The request object
 * @param {Object} res - The response object
 * @param {Function} next - The next middleware function
 * @returns {void}
 */
const restrictHttpMethods = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const method = req.method;

  if (!method || !VALID_HTTP_METHODS.includes(method)) {
    res.status(HttpStatusCode.METHOD_NOT_ALLOWED).json({
      success: false,
      message: "only GET, POST, PUT and DELETE that are valid methods",
    });

    return;
  }

  next();
};

export { restrictHttpMethods };
