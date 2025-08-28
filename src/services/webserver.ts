import express from "express";
import type { Application } from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import cors from "cors";
import { restrictHttpMethods } from "../middlewares/httpMethods.middleware.js";
import logMiddleware from "../middlewares/log.middleware.js";

class Webserver {
  protected name: string;
  protected port: number;
  protected app: Application;

  protected init = () => {
    this.app.use(cors({ origin: "*" }));
    this.app.use(restrictHttpMethods);
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));
    this.app.use(cookieParser());
    this.app.use(logMiddleware);
    this.app.use(helmet());
  };

  constructor(port: number, name: string) {
    this.port = port;
    this.name = name;
    this.app = express();
    this.init();
  }

  public start = () => {
    try {
      this.app.listen(this.port, () => {
        console.log(`${this.name} is listening in port ${this.port}`);
      });
    } catch {
      console.error(`Error starting ${this.name}:`);
    }
  };
}

export default Webserver;
