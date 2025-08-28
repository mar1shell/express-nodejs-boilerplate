import { body, validationResult } from "express-validator";
import type { Response, Request, NextFunction } from "express";

export const handleValidationErrors = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((error) => ({
        field: error.type === "field" ? error.path : error.type,
        message: error.msg,
        value: error.type === "field" ? error.value : undefined,
      })),
    });
  }

  next();
};

const loginValidator = [
  body("email").isEmail().withMessage("ple"),
  body("password")
    .isEmpty()
    .withMessage("password must not be empty")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 charachters long"),
  handleValidationErrors,
];

export { loginValidator };
