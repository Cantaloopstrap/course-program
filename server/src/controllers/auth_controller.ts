import { type NextFunction, type Request, type Response } from "express";
import AuthService from "../services/auth_service";

export class AuthController {
  static async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { email, password } = req.body;
      const result = await AuthService.login({ email, password });
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}

export default AuthController;
