import type { NextFunction, Response, Request } from "express";
import { ZodError } from "zod";
import { ResponseError } from "../errors/response_error";

export const errorMiddleware = async (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof ZodError) {
    // Format Zod errors into a readable object: { field: [messages] }
    const formatted: Record<string, string[]> = {};
    for (const issue of error.issues) {
      const path = issue.path.join('.') || '_';
      if (!formatted[path]) formatted[path] = [];
      formatted[path].push(issue.message);
    }
    res.status(400).json({
      errors: formatted,
    });
  } else if (error instanceof ResponseError) {
    res.status(error.status).json({
      errors: error.message,
    });
  } else {
    res.status(500).json({
      errors: error.message,
    });
  }
};
