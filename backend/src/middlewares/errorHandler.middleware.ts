import { ErrorRequestHandler } from "express";
import { HTTPStatus } from "../config/http.config";

export const errorHandler: ErrorRequestHandler = (err, req, res, next):any => {
  console.log("Error occurred in PATH:", req.path);

  return res.status(HTTPStatus.INTERNAL_SERVER_ERROR).json({
    message: err.message || "Internal Server Error",
    error: err?.message || "unknown error occurred"
  })
}