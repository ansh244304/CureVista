"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const node_1 = require("better-auth/node");
const auth_1 = require("./lib/auth");
const swagger_1 = __importDefault(require("./config/swagger"));
const error_middleware_1 = require("./middlewares/error.middleware");
// Routes
const videoSession_routes_1 = __importDefault(require("./routes/videoSession.routes"));
const surgery_routes_1 = __importDefault(require("./routes/surgery.routes"));
const report_routes_1 = __importDefault(require("./routes/report.routes"));
const otp_routes_1 = __importDefault(require("./routes/otp.routes"));
const hospital_routes_1 = __importDefault(require("./routes/hospital.routes"));
const doctor_routes_1 = __importDefault(require("./routes/doctor.routes"));
const appointment_routes_1 = __importDefault(require("./routes/appointment.routes"));
const review_routes_1 = __importDefault(require("./routes/review.routes"));
const dashboard_routes_1 = __importDefault(require("./routes/dashboard.routes"));
const search_routes_1 = __importDefault(require("./routes/search.routes"));
const upload_routes_1 = __importDefault(require("./routes/upload.routes"));
const compare_routes_1 = __importDefault(require("./routes/compare.routes"));
const profile_routes_1 = __importDefault(require("./routes/profile.routes"));
const payment_routes_1 = __importDefault(require("./routes/payment.routes"));
const admin_routes_1 = __importDefault(require("./routes/admin.routes"));
const app = (0, express_1.default)();
// ==========================================
// CORS
// ==========================================
const allowedOrigins = [
    "http://localhost:5173",
    "http://192.168.29.94:5173",
];
app.use((0, cors_1.default)({
    origin: allowedOrigins,
    credentials: true,
}));
app.options("*", (0, cors_1.default)({
    origin: allowedOrigins,
    credentials: true,
}));
// ==========================================
// BODY PARSER
// ==========================================
app.use(express_1.default.json({
    verify: (req, _res, buffer) => {
        req.rawBody = Buffer.from(buffer);
    },
}));
// ==========================================
// HOME
// ==========================================
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to CureVista API 🚀",
    });
});
// ==========================================
// BETTER AUTH
// ==========================================
app.all("/api/auth/*", (0, node_1.toNodeHandler)(auth_1.auth));
// ==========================================
// SWAGGER
// ==========================================
app.use("/api-docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.default));
// ==========================================
// API ROUTES
// ==========================================
app.use("/api", profile_routes_1.default);
app.use("/api", otp_routes_1.default);
app.use("/api", hospital_routes_1.default);
app.use("/api", doctor_routes_1.default);
app.use("/api", appointment_routes_1.default);
app.use("/api", payment_routes_1.default);
app.use("/api", admin_routes_1.default);
app.use("/api", review_routes_1.default);
app.use("/api", dashboard_routes_1.default);
app.use("/api", search_routes_1.default);
app.use("/api", upload_routes_1.default);
app.use("/api/surgeries", compare_routes_1.default);
app.use('/api/', report_routes_1.default);
app.use("/api", surgery_routes_1.default);
app.use("/api", videoSession_routes_1.default);
// ==========================================
// ERROR HANDLER
// ==========================================
app.use(error_middleware_1.errorHandler);
exports.default = app;
