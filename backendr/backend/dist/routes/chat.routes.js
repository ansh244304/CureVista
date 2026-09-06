"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const chat_controllers_1 = require("../controllers/chat.controllers");
const auth_middlewares_1 = require("../middlewares/auth.middlewares");
const router = (0, express_1.Router)();
// ==========================================
// CREATE CONVERSATION
// ==========================================
router.post("/conversations", auth_middlewares_1.authMiddleware, chat_controllers_1.createConversation);
// ==========================================
// GET MY CONVERSATIONS
// ==========================================
router.get("/conversations", auth_middlewares_1.authMiddleware, chat_controllers_1.getConversations);
// ==========================================
// GET CONVERSATION MESSAGES
// ==========================================
router.get("/conversations/:id/messages", auth_middlewares_1.authMiddleware, chat_controllers_1.getMessages);
// ==========================================
// SEND MESSAGE
// ==========================================
router.post("/conversations/:id/messages", auth_middlewares_1.authMiddleware, chat_controllers_1.sendMessage);
// ==========================================
// MARK MESSAGE AS READ
// ==========================================
router.patch("/messages/:id/read", auth_middlewares_1.authMiddleware, chat_controllers_1.markMessageRead);
exports.default = router;
