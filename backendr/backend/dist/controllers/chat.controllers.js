"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.markMessageRead = exports.sendMessage = exports.getMessages = exports.getConversations = exports.createConversation = void 0;
const chat_services_1 = require("../services/chat.services");
// ==========================================
// CREATE CONVERSATION
// ==========================================
const createConversation = async (req, res) => {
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
        const conversation = await (0, chat_services_1.createConversationService)(req.user.id, doctorId);
        return res.status(201).json({
            success: true,
            conversation,
        });
    }
    catch (error) {
        console.error("CREATE CONVERSATION ERROR:", error);
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
exports.createConversation = createConversation;
// ==========================================
// GET CONVERSATIONS
// ==========================================
const getConversations = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const conversations = await (0, chat_services_1.getConversationsService)(req.user.id);
        return res.status(200).json({
            success: true,
            conversations,
        });
    }
    catch (error) {
        console.error("GET CONVERSATIONS ERROR:", error);
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};
exports.getConversations = getConversations;
// ==========================================
// GET MESSAGES
// ==========================================
const getMessages = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const conversationId = req.params.id;
        if (!conversationId) {
            return res.status(400).json({
                success: false,
                message: "Conversation ID is required",
            });
        }
        const messages = await (0, chat_services_1.getMessagesService)(conversationId, req.user.id);
        return res.status(200).json({
            success: true,
            messages,
        });
    }
    catch (error) {
        console.error("GET MESSAGES ERROR:", error);
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
exports.getMessages = getMessages;
// ==========================================
// SEND MESSAGE
// ==========================================
const sendMessage = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const { content } = req.body;
        if (!content ||
            typeof content !== "string" ||
            !content.trim()) {
            return res.status(400).json({
                success: false,
                message: "Message content is required",
            });
        }
        const conversationId = req.params.id;
        if (!conversationId) {
            return res.status(400).json({
                success: false,
                message: "Conversation ID is required",
            });
        }
        const message = await (0, chat_services_1.sendMessageService)(conversationId, req.user.id, content.trim());
        return res.status(201).json({
            success: true,
            message,
        });
    }
    catch (error) {
        console.error("SEND MESSAGE ERROR:", error);
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
exports.sendMessage = sendMessage;
// ==========================================
// MARK MESSAGE AS READ
// ==========================================
const markMessageRead = async (req, res) => {
    try {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const messageId = req.params.id;
        if (!messageId) {
            return res.status(400).json({
                success: false,
                message: "Message ID is required",
            });
        }
        const message = await (0, chat_services_1.markMessageReadService)(messageId);
        return res.status(200).json({
            success: true,
            message,
        });
    }
    catch (error) {
        console.error("MARK MESSAGE READ ERROR:", error);
        return res.status(400).json({
            success: false,
            message: error.message,
        });
    }
};
exports.markMessageRead = markMessageRead;
