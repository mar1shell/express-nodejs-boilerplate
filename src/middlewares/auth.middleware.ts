import type { NextFunction, Request, Response } from "express";
import { extractAccessToken, verifyAccessToken } from "../utils/tokens.js";
import { HttpStatusCode } from "../utils/constants.js";

const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const accessToken = extractAccessToken(req);

  if (!accessToken) {
    return res.status(HttpStatusCode.UNAUTHORIZED).json({
      status: "failed",
      message: "no access token provided",
    });
  }

  const payload = verifyAccessToken(accessToken);

  if (!payload) {
    return res
      .status(HttpStatusCode.FORBIDDEN)
      .json({ status: "failed", message: "access token invalid/expired" });
  }

  res.locals = {
    ...res.locals,
    payload,
  };

  next();
};

export { authenticate };
