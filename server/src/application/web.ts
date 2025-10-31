import express from "express";
import cors from "cors";

import { errorMiddleware } from "../middleware/error-middleware";
import { publicRouter } from "../routes/public-api";
import { adminRouter } from "../routes/admin-api";

export const web = express();
web.use(express.json());
web.use(cors());

web.use(publicRouter);
// mount admin routes under /admin
web.use('/admin', adminRouter);
web.use(errorMiddleware);
