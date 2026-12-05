
import logger from "../utils/logger.js";

const errorMiddleware = (err, req, res, next) => {
  logger.error(
    {
      error: err.message,
      stack: err.stack,
      name: err.name,
      code: err.code,
    },
    "Request failed"
  );

  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Email is already registered",
    });
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed. Please check your input.",
    });
  }

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "Internal server error"
        : err.message,
  });
};

export default errorMiddleware;