import { type Request, type Response, type NextFunction } from "express";
import jwt from "jsonwebtoken";
import { ResponseError } from "../errors/response_error";

const JWT_SECRET = process.env.JWT_SECRET || "change-me";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const header = req.headers["authorization"] as string | undefined;
    if (!header) {
      throw new ResponseError(401, "Unauthorized");
    }

    const parts = header.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
      throw new ResponseError(401, "Unauthorized");
    }

    const token = parts[1];
    const decoded = jwt.verify(token, JWT_SECRET) as any;

    // Attach admin payload to request
    (req as any).admin = decoded;
    next();
  } catch (error) {
    next(new ResponseError(401, "Unauthorized"));
  }
};

export default authMiddleware;
