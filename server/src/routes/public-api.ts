import express from "express";
import { CoursesController } from "../controllers/courses_controller";
import { RegistrationController } from "../controllers/registration_controller";
import { AuthController } from "../controllers/auth_controller";

export const publicRouter = express.Router();
// Public routes
publicRouter.get("/courses", CoursesController.get);
publicRouter.post("/register", RegistrationController.register);
// Admin login (public)
publicRouter.post("/admin/login", AuthController.login);
