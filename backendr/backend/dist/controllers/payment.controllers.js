"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.paymentWebhook = exports.verifyPayment = exports.createPaymentOrder = void 0;
const crypto_1 = __importDefault(require("crypto"));
const payment_services_1 = require("../services/payment.services");
const createPaymentOrder = async (req, res, next) => {
    try {
        if (!req.user?.id)
            return res.status(401).json({ success: false, message: "Unauthorized" });
        const result = await (0, payment_services_1.createPaymentOrderService)(req.body, req.user.id);
        res.status(201).json({ success: true, ...result });
    }
    catch (error) {
        next(error);
    }
};
exports.createPaymentOrder = createPaymentOrder;
const verifyPayment = async (req, res, next) => {
    try {
        if (!req.user?.id)
            return res.status(401).json({ success: false, message: "Unauthorized" });
        const { orderId, razorpayPaymentId, razorpaySignature } = req.body;
        const appointment = await (0, payment_services_1.verifyPaymentService)(orderId, razorpayPaymentId, razorpaySignature, req.user.id);
        res.json({ success: true, message: "Payment successful and appointment confirmed", appointment });
    }
    catch (error) {
        next(error);
    }
};
exports.verifyPayment = verifyPayment;
const paymentWebhook = async (req, res, next) => {
    try {
        const signature = req.header("x-razorpay-signature") || "";
        const rawBody = req.rawBody;
        const expected = crypto_1.default.createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET || "")
            .update(rawBody || Buffer.from(JSON.stringify(req.body))).digest("hex");
        if (!signature || signature !== expected)
            return res.status(401).json({ success: false, message: "Invalid webhook signature" });
        if (req.body.event === "payment.captured" || req.body.event === "order.paid") {
            const entity = req.body.payload?.payment?.entity || req.body.payload?.order?.entity;
            if (entity?.order_id && entity?.id)
                await (0, payment_services_1.markPaymentFromWebhook)(entity.order_id, entity.id);
        }
        res.json({ success: true });
    }
    catch (error) {
        next(error);
    }
};
exports.paymentWebhook = paymentWebhook;
