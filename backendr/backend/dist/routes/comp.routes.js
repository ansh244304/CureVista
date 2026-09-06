"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const comp_controllers_1 = require("../controllers/comp.controllers");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const role_middlewares_1 = require("../middlewares/role.middlewares");
const router = (0, express_1.Router)();
router.get("/compare/surgeries", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("ADMIN", "DOCTOR", "PATIENT"), comp_controllers_1.compareSurgeries);
exports.default = router;
