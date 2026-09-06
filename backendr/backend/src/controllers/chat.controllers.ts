import { Response } from "express";

import { AuthRequest } from "../middlewares/auth.middlewares";

import {
    createConversationService,
    getConversationsService,
    getMessagesService,
    sendMessageService,
    markMessageReadService,
} from "../services/chat.services";

// ==========================================
// CREATE CONVERSATION
// ==========================================

export const createConversation = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const { doctorId } = req.body;

        if (!doctorId) {
            return res.status(400).json({
                success: false,
                message: "Doctor ID is required",
            });
        }

        const conversation =
            await createConversationService(
                req.user.id,
                doctorId
            );

        return res.status(201).json({
            success: true,
            conversation,
        });

    } catch (error: any) {
        console.error(
            "CREATE CONVERSATION ERROR:",
            error
        );

        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// ==========================================
// GET CONVERSATIONS
// ==========================================

export const getConversations = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const conversations =
            await getConversationsService(
                req.user.id
            );

        return res.status(200).json({
            success: true,
            conversations,
        });

    } catch (error: any) {
        console.error(
            "GET CONVERSATIONS ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// ==========================================
// GET MESSAGES
// ==========================================

export const getMessages = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const conversationId =
            req.params.id;

        if (!conversationId) {
            return res.status(400).json({
                success: false,
                message:
                    "Conversation ID is required",
            });
        }

        const messages =
            await getMessagesService(
                conversationId,
                req.user.id
            );

        return res.status(200).json({
            success: true,
            messages,
        });

    } catch (error: any) {
        console.error(
            "GET MESSAGES ERROR:",
            error
        );

        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// ==========================================
// SEND MESSAGE
// ==========================================

export const sendMessage = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const { content } = req.body;

        if (
            !content ||
            typeof content !== "string" ||
            !content.trim()
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Message content is required",
            });
        }

        const conversationId =
            req.params.id;

        if (!conversationId) {
            return res.status(400).json({
                success: false,
                message:
                    "Conversation ID is required",
            });
        }

        const message =
            await sendMessageService(
                conversationId,
                req.user.id,
                content.trim()
            );

        return res.status(201).json({
            success: true,
            message,
        });

    } catch (error: any) {
        console.error(
            "SEND MESSAGE ERROR:",
            error
        );

        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};

// ==========================================
// MARK MESSAGE AS READ
// ==========================================

export const markMessageRead = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }

        const messageId =
            req.params.id;

        if (!messageId) {
            return res.status(400).json({
                success: false,
                message:
                    "Message ID is required",
            });
        }

        const message =
            await markMessageReadService(
                messageId
            );

        return res.status(200).json({
            success: true,
            message,
        });

    } catch (error: any) {
        console.error(
            "MARK MESSAGE READ ERROR:",
            error
        );

        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};