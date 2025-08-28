import ResourceService from "./services/resources.service.js";
import AuthService from "./services/auth.service.js";
import { AUTH_SERVICE, RESOURCE_SERVICE } from "./config/config.js";

if (isNaN(AUTH_SERVICE.PORT)) {
  throw Error("AUTH_PORT is required but not defined in environment variables");
}

if (isNaN(RESOURCE_SERVICE.PORT)) {
  throw Error(
    "RESSOURCE_PORT is required but not defined in environment variables",
  );
}

const authServer = new AuthService(AUTH_SERVICE.PORT, "Auth service");
const resourceServer = new ResourceService(
  RESOURCE_SERVICE.PORT,
  "Ressource service",
);

authServer.start();
resourceServer.start();
