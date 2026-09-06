import { Router } from "express";

import {
  getAllSurgeries,
  getSurgeryById,
  compareSurgery,
} from "../controllers/surgery.controller";

import { authMiddleware } from "../middlewares/auth.middlewares";

const router = Router();

router.get(
  "/surgeries",
  authMiddleware,
  getAllSurgeries
);

router.get(
  "/surgeries/:id",
  authMiddleware,
  getSurgeryById
);

router.get(
  "/surgeries/:id/compare",
  authMiddleware,
  compareSurgery
);

export default router;