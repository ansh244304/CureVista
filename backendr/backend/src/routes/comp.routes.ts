import { Router } from "express";

import {
    compareSurgeries,
} from "../controllers/comp.controllers";

import {
    authMiddleware,
} from "../middlewares/auth.middlewares";

import {
    authorize,
} from "../middlewares/role.middlewares";


const router = Router();


router.get(
    "/compare/surgeries",

    authMiddleware,

    authorize(
        "ADMIN",
        "DOCTOR",
        "PATIENT"
    ),

    compareSurgeries
);


export default router;