import express from "express";
import { CoursesController } from "../controllers/courses_controller";
import { RegistrationController } from "../controllers/registration_controller";
import { authMiddleware } from "../middleware/auth_middleware";

export const adminRouter = express.Router();

// Protect all admin routes
adminRouter.use(authMiddleware);

// Courses management (admin only)
adminRouter.get("/courses", CoursesController.get);
adminRouter.post("/courses", CoursesController.create);
adminRouter.put("/courses/:id", CoursesController.update);
adminRouter.delete("/courses/:id", CoursesController.delete);
adminRouter.get("/courses/:id", CoursesController.getById);

// Registrations management (admin only)
adminRouter.get("/registrations", RegistrationController.getAll);
adminRouter.delete("/registrations/:id", RegistrationController.delete);

export default adminRouter;
