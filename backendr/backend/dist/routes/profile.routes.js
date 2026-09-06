"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const profile_controllers_1 = require("../controllers/profile.controllers");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const router = (0, express_1.Router)();
// ==========================================
// GET PROFILE
// ==========================================
router.get("/profile", auth_middlewares_1.authMiddleware, profile_controllers_1.getProfileController);
// ==========================================
// UPDATE PROFILE
// ==========================================
router.put("/profile", auth_middlewares_1.authMiddleware, profile_controllers_1.updateProfileController);
exports.default = router;
