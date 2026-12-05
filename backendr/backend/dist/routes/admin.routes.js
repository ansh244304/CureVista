"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const admin_controllers_1 = require("../controllers/admin.controllers");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const role_middlewares_1 = require("../middlewares/role.middlewares");
const router = (0, express_1.Router)();
router.use(auth_middlewares_1.authMiddleware);
router.get("/admin/users", (0, role_middlewares_1.authorize)("ADMIN"), admin_controllers_1.getAdminUsers);
router.patch("/admin/users/:id/role", (0, role_middlewares_1.authorize)("ADMIN"), admin_controllers_1.updateUserRole);
// ==========================================
// HOSPITAL ADMIN ASSIGNMENT
// Platform ADMIN only
// ==========================================
router.get("/admin/hospitals", (0, role_middlewares_1.authorize)("ADMIN"), admin_controllers_1.getAdminHospitals);
router.patch("/admin/hospitals/:hospitalId/assign-admin", (0, role_middlewares_1.authorize)("ADMIN"), admin_controllers_1.assignHospitalAdmin);
router.delete("/admin/hospitals/:hospitalId/admin", (0, role_middlewares_1.authorize)("ADMIN"), admin_controllers_1.removeHospitalAdmin);
exports.default = router;
