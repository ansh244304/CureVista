import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middlewares";
import { createPaymentOrder, paymentWebhook, verifyPayment } from "../controllers/payment.controllers";

const router = Router();
router.post("/payments/webhook", paymentWebhook);
router.use(authMiddleware);
router.post("/payments/create-order", createPaymentOrder);
router.post("/payments/verify", verifyPayment);
export default router;
