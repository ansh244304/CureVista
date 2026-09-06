import {
  Router,
} from "express";

import {
  getProfileController,
  updateProfileController,
} from "../controllers/profile.controllers";

import {
  authMiddleware,
} from "../middlewares/auth.middlewares";


const router = Router();


// ==========================================
// GET PROFILE
// ==========================================

router.get(
  "/profile",
  authMiddleware,
  getProfileController
);


// ==========================================
// UPDATE PROFILE
// ==========================================

router.put(
  "/profile",
  authMiddleware,
  updateProfileController
);


export default router;