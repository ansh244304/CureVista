import { Router } from "express";

import {
    createReport,
    getMyReports,
    getReportById,
    deleteReport,
} from "../controllers/report.controllers";

import { authMiddleware } from "../middlewares/auth.middlewares";
import { authorize } from "../middlewares/role.middlewares";
import reportUpload from "../middlewares/upload.middlewares";

const router = Router();

router.post(
    "/reports",
    authMiddleware,
    authorize("PATIENT"),
    reportUpload.single("file"), // ✅ matches frontend
    createReport
);

router.get(
    "/reports",
    authMiddleware,
    authorize("PATIENT"),
    getMyReports
);

router.get(
    "/reports/:id",
    authMiddleware,
    authorize("PATIENT"),
    getReportById
);

router.delete(
    "/reports/:id",
    authMiddleware,
    authorize("PATIENT"),
    deleteReport
);

export default router;