import dotenv from "dotenv";

dotenv.config();

const SERVER_CONFIG = {
  ENV: process.env.NODE_ENV || "development",
};

const RESOURCE_SERVICE = {
  PORT: Number(process.env.RESOURCE_PORT),
};

const AUTH_SERVICE = {
  PORT: Number(process.env.AUTH_PORT),
};

const JWT_CONFIG = {
  JWT_SECRET: process.env.JWT_SECRET_KEY,
  JWT_REFRESH_SECRET_KEY: process.env.JWT_REFRESH_SECRET_KEY,
};

export { SERVER_CONFIG, JWT_CONFIG, RESOURCE_SERVICE, AUTH_SERVICE };
