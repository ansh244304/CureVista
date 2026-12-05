import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { toNodeHandler } from "better-auth/node";

import { auth } from "./lib/auth";
import swaggerSpec from "./config/swagger";
import { errorHandler } from "./middlewares/error.middleware";

// Routes
import videoSessionRoutes from "./routes/videoSession.routes";
import surgeryRoutes from "./routes/surgery.routes";
import reportRoutes from "./routes/report.routes";
import otpRoutes from "./routes/otp.routes";
import hospitalRoutes from "./routes/hospital.routes";
import doctorRoutes from "./routes/doctor.routes";
import appointmentRoutes from "./routes/appointment.routes";
import reviewRoutes from "./routes/review.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import searchRoutes from "./routes/search.routes";
import uploadRoutes from "./routes/upload.routes";
import compareRoutes from "./routes/compare.routes";
import profileRoutes from "./routes/profile.routes";
import paymentRoutes from "./routes/payment.routes";
import adminRoutes from "./routes/admin.routes";

const app = express();


// ==========================================
// CORS
// ==========================================

const allowedOrigins = [
  "http://localhost:5173",
  "http://192.168.29.94:5173",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

app.options(
  "*",
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

// ==========================================
// BODY PARSER
// ==========================================

app.use(express.json({
  verify: (req, _res, buffer) => {
    (req as express.Request & { rawBody?: Buffer }).rawBody = Buffer.from(buffer);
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

app.all(
  "/api/auth/*",
  toNodeHandler(auth)
);


// ==========================================
// SWAGGER
// ==========================================

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);


// ==========================================
// API ROUTES
// ==========================================

app.use(
  "/api",
  profileRoutes
);

app.use(
  "/api",
  otpRoutes
);

app.use(
  "/api",
  hospitalRoutes
);

app.use(
  "/api",
  doctorRoutes
);

app.use(
  "/api",
  appointmentRoutes
);
app.use("/api", paymentRoutes);

app.use(
  "/api",
  adminRoutes
);

app.use(
  "/api",
  reviewRoutes
);

app.use(
  "/api",
  dashboardRoutes
);

app.use(
  "/api",
  searchRoutes
);

app.use(
  "/api",
  uploadRoutes
);

app.use(
  "/api/surgeries",
  compareRoutes
);
app.use('/api/', reportRoutes);  
app.use(
  "/api",
  surgeryRoutes
);
app.use(
  "/api",
  videoSessionRoutes
);  
// ==========================================
// ERROR HANDLER
// ==========================================

app.use(errorHandler);


export default app;