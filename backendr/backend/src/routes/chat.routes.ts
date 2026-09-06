import { Router } from "express";

import {
    createConversation,
    getConversations,
    getMessages,
    sendMessage,
    markMessageRead,
} from "../controllers/chat.controllers";

import { authMiddleware } from "../middlewares/auth.middlewares";

const router = Router();

// ==========================================
// CREATE CONVERSATION
// ==========================================

router.post(
    "/conversations",
    authMiddleware,
    createConversation
);

// ==========================================
// GET MY CONVERSATIONS
// ==========================================

router.get(
    "/conversations",
    authMiddleware,
    getConversations
);

// ==========================================
// GET CONVERSATION MESSAGES
// ==========================================

router.get(
    "/conversations/:id/messages",
    authMiddleware,
    getMessages
);

// ==========================================
// SEND MESSAGE
// ==========================================

router.post(
    "/conversations/:id/messages",
    authMiddleware,
    sendMessage
);

// ==========================================
// MARK MESSAGE AS READ
// ==========================================

router.patch(
    "/messages/:id/read",
    authMiddleware,
    markMessageRead
);

export default router;