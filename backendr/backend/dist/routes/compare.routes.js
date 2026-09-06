"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const compare_controller_1 = require("../controllers/compare.controller");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const role_middlewares_1 = require("../middlewares/role.middlewares");
const router = (0, express_1.Router)();
// ===============================
// PUBLIC ROUTES
// ===============================
router.get("/", compare_controller_1.getAllSurgeriesController);
router.get("/:id", compare_controller_1.getSurgeryByIdController);
// ===============================
// ADMIN ROUTES
// ===============================
router.post("/", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN"), compare_controller_1.createSurgeryController);
router.put("/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN"), compare_controller_1.updateSurgeryController);
router.delete("/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN"), compare_controller_1.deleteSurgeryController);
exports.default = router;
