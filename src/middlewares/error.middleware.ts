import type { NextFunction, Request, Response } from "express";
import { HttpStatusCode } from "../utils/constants.js";

const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
    status: "error",
    message: err.message,
  });
};

export default errorMiddleware;
