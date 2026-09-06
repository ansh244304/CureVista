import { Router } from "express";

import {
  createSurgeryController,
  getAllSurgeriesController,
  getSurgeryByIdController,
  updateSurgeryController,
  deleteSurgeryController,
} from "../controllers/compare.controller";

import { authMiddleware } from "../middlewares/auth.middlewares";
import { authorize } from "../middlewares/role.middlewares";

const router = Router();

// ===============================
// PUBLIC ROUTES
// ===============================

router.get("/", getAllSurgeriesController);

router.get("/:id", getSurgeryByIdController);

// ===============================
// ADMIN ROUTES
// ===============================

router.post(
  "/",
  authMiddleware,
  authorize("ADMIN"),
  createSurgeryController
);

router.put(
  "/:id",
  authMiddleware,
  authorize("ADMIN"),
  updateSurgeryController
);

router.delete(
  "/:id",
  authMiddleware,
  authorize("ADMIN"),
  deleteSurgeryController
);

export default router;
