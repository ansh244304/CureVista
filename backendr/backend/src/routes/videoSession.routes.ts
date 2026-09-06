import { Router } from "express";

import {
    createVideoSession,
    getVideoSession,
} from "../controllers/videoSession.controllers";

import { authMiddleware } from "../middlewares/auth.middlewares";

const router = Router();


// Create video session
router.post(
    "/video-sessions",
    authMiddleware,
    createVideoSession
);


// Get video session
router.get(
    "/video-sessions/:appointmentId",
    authMiddleware,
    getVideoSession
);

export default router;