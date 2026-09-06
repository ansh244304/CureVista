import { NextFunction, Request, Response } from "express";
import crypto from "crypto";
import { AuthRequest } from "../middlewares/auth.middlewares";
import { createPaymentOrderService, markPaymentFromWebhook, verifyPaymentService } from "../services/payment.services";

export const createPaymentOrder = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user?.id) return res.status(401).json({ success: false, message: "Unauthorized" });
    const result = await createPaymentOrderService(req.body, req.user.id);
    res.status(201).json({ success: true, ...result });
  } catch (error) { next(error); }
};

export const verifyPayment = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    if (!req.user?.id) return res.status(401).json({ success: false, message: "Unauthorized" });
    const { orderId, razorpayPaymentId, razorpaySignature } = req.body;
    const appointment = await verifyPaymentService(orderId, razorpayPaymentId, razorpaySignature, req.user.id);
    res.json({ success: true, message: "Payment successful and appointment confirmed", appointment });
  } catch (error) { next(error); }
};

export const paymentWebhook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const signature = req.header("x-razorpay-signature") || "";
    const rawBody = (req as Request & { rawBody?: Buffer }).rawBody;
    const expected = crypto.createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET || "")
      .update(rawBody || Buffer.from(JSON.stringify(req.body))).digest("hex");
    if (!signature || signature !== expected) return res.status(401).json({ success: false, message: "Invalid webhook signature" });
    if (req.body.event === "payment.captured" || req.body.event === "order.paid") {
      const entity = req.body.payload?.payment?.entity || req.body.payload?.order?.entity;
      if (entity?.order_id && entity?.id) await markPaymentFromWebhook(entity.order_id, entity.id);
    }
    res.json({ success: true });
  } catch (error) { next(error); }
};
