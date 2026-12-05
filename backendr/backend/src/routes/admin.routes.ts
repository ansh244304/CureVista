import { Router } from "express";

import {
    assignHospitalAdmin,
    getAdminHospitals,
    getAdminUsers,
    removeHospitalAdmin,
    updateUserRole,
} from "../controllers/admin.controllers";

import { authMiddleware } from "../middlewares/auth.middlewares";
import { authorize } from "../middlewares/role.middlewares";

const router = Router();

router.use(authMiddleware);

router.get(
    "/admin/users",
    authorize("ADMIN"),
    getAdminUsers
);

router.patch(
    "/admin/users/:id/role",
    authorize("ADMIN"),
    updateUserRole
);

// ==========================================
// HOSPITAL ADMIN ASSIGNMENT
// Platform ADMIN only
// ==========================================

router.get(
    "/admin/hospitals",
    authorize("ADMIN"),
    getAdminHospitals
);

router.patch(
    "/admin/hospitals/:hospitalId/assign-admin",
    authorize("ADMIN"),
    assignHospitalAdmin
);

router.delete(
    "/admin/hospitals/:hospitalId/admin",
    authorize("ADMIN"),
    removeHospitalAdmin
);

export default router;
