"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const report_controllers_1 = require("../controllers/report.controllers");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const role_middlewares_1 = require("../middlewares/role.middlewares");
const upload_middlewares_1 = __importDefault(require("../middlewares/upload.middlewares"));
const router = (0, express_1.Router)();
router.post("/reports", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("PATIENT"), upload_middlewares_1.default.single("file"), // ✅ matches frontend
report_controllers_1.createReport);
router.get("/reports", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("PATIENT"), report_controllers_1.getMyReports);
router.get("/reports/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("PATIENT"), report_controllers_1.getReportById);
router.delete("/reports/:id", auth_middlewares_1.authMiddleware, (0, role_middlewares_1.authorize)("PATIENT"), report_controllers_1.deleteReport);
exports.default = router;
