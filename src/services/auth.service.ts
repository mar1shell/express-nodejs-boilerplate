import Webserver from "./webserver.js";
import { authRateLimiter } from "../middlewares/rateLimiter.middleware.js";
import { HttpStatusCode } from "../utils/constants.js";
import errorMiddleware from "../middlewares/error.middleware.js";

class AuthService extends Webserver {
  protected init = () => {
    this.app.use(authRateLimiter);

    this.app.get("/v1", (req, res) => {
      res.status(HttpStatusCode.OK).json({ message: "Auth Server is working" });
    });

    this.app.use(errorMiddleware);
  };

  constructor(port: number, name: string) {
    super(port, name);

    this.init();
  }
}

export default AuthService;
