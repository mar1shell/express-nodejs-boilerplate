import jwt from "jsonwebtoken";
import { JWT_CONFIG } from "../config/config.js";
import type { Payload } from "../types/index.js";
import type { Request } from "express";

const JWT_SECRET_KEY = JWT_CONFIG.JWT_SECRET;
const JWT_REFRESH_SECRET_KEY = JWT_CONFIG.JWT_REFRESH_SECRET_KEY;

if (!JWT_SECRET_KEY) {
  throw new Error(
    "JWT_SECRET is required but not defined in environment variables",
  );
}

if (!JWT_REFRESH_SECRET_KEY) {
  throw new Error(
    "JWT_REFRESH_SECRET_KEY is required but not defined in environment variables",
  );
}

const generateAccessToken = (data: Payload) => {
  const accessToken = jwt.sign({ data }, JWT_SECRET_KEY, { expiresIn: "15m" });

  return accessToken;
};

const generateRefreshToken = (data: Payload) => {
  const refreshToken = jwt.sign({ data }, JWT_REFRESH_SECRET_KEY, {
    expiresIn: "30d",
  });

  return refreshToken;
};

const verifyAccessToken = (accessToken: string) => {
  try {
    const payload = jwt.verify(accessToken, JWT_SECRET_KEY);

    return payload;
  } catch {
    return null;
  }
};

const verifyRefreshToken = (refreshToken: string) => {
  try {
    const payload = jwt.verify(refreshToken, JWT_REFRESH_SECRET_KEY);

    return payload;
  } catch {
    return null;
  }
};

const extractAccessToken = (req: Request): string | null => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return null;
  }

  try {
    const accessToken = authHeader.split(" ")[1];

    return accessToken ?? null;
  } catch {
    return null;
  }
};

const extractRefreshToken = (req: Request): string | null => {
  try {
    const refreshToken = req.cookies?.refreshToken;

    return refreshToken;
  } catch {
    return null;
  }
};

export {
  generateAccessToken,
  generateRefreshToken,
  extractAccessToken,
  extractRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};
