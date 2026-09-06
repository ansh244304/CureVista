"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const videoSession_controllers_1 = require("../controllers/videoSession.controllers");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const router = (0, express_1.Router)();
// Create video session
router.post("/video-sessions", auth_middlewares_1.authMiddleware, videoSession_controllers_1.createVideoSession);
// Get video session
router.get("/video-sessions/:appointmentId", auth_middlewares_1.authMiddleware, videoSession_controllers_1.getVideoSession);
exports.default = router;
