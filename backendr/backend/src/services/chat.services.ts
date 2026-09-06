import { prisma } from "../config/Prisma";


// ========================================
// CREATE CONVERSATION
// ========================================

export const createConversationService = async (
    patientId: string,
    doctorId: string
) => {

    // 1. Check patient
    const patient = await prisma.user.findUnique({
        where: {
            id: patientId,
        },
    });

    if (!patient) {
        throw new Error("Patient not found");
    }


    // 2. Make sure user is actually PATIENT
    if (patient.role !== "PATIENT") {
        throw new Error(
            "Only patients can create conversations"
        );
    }


    // 3. Check doctor
    const doctor = await prisma.doctor.findUnique({
        where: {
            id: doctorId,
        },
    });

    if (!doctor) {
        throw new Error("Doctor not found");
    }


    // 4. Check appointment
    const appointment =
        await prisma.appointment.findFirst({
            where: {
                userId: patientId,
                doctorId: doctorId,

                status: {
                    in: [
                        "CONFIRMED",
                        "COMPLETED",
                    ],
                },
            },
        });


    if (!appointment) {
        throw new Error(
            "You can only chat with a doctor after a confirmed appointment"
        );
    }


    // 5. Check existing conversation
    const existingConversation =
        await prisma.conversation.findUnique({
            where: {
                patientId_doctorId: {
                    patientId,
                    doctorId,
                },
            },
        });


    if (existingConversation) {
        return existingConversation;
    }


    // 6. Create conversation
    const conversation =
        await prisma.conversation.create({
            data: {
                patientId,
                doctorId,
            },
        });


    return conversation;
};


// ========================================
// GET MY CONVERSATIONS
// ========================================

export const getConversationsService = async (
    userId: string
) => {

    // Check if current user is doctor
    const doctor = await prisma.doctor.findUnique({
        where: {
            userId,
        },
    });


    // ==============================
    // DOCTOR
    // ==============================

    if (doctor) {

        const conversations =
            await prisma.conversation.findMany({

                where: {
                    doctorId: doctor.id,
                },

                include: {

                    messages: {
                        orderBy: {
                            createdAt: "desc",
                        },

                        take: 1,
                    },

                },

                orderBy: {
                    updatedAt: "desc",
                },
            });


        return conversations;
    }


    // ==============================
    // PATIENT
    // ==============================

    const conversations =
        await prisma.conversation.findMany({

            where: {
                patientId: userId,
            },

            include: {

                messages: {
                    orderBy: {
                        createdAt: "desc",
                    },

                    take: 1,
                },

            },

            orderBy: {
                updatedAt: "desc",
            },
        });


    return conversations;
};


// ========================================
// GET CONVERSATION MESSAGES
// ========================================

export const getMessagesService = async (
    conversationId: string,
    userId: string
) => {

    // 1. Find conversation
    const conversation =
        await prisma.conversation.findUnique({
            where: {
                id: conversationId,
            },
        });


    if (!conversation) {
        throw new Error(
            "Conversation not found"
        );
    }


    // 2. Check if current user is doctor
    const doctor =
        await prisma.doctor.findUnique({
            where: {
                userId,
            },
        });


    // 3. Check permission
    const isPatient =
        conversation.patientId === userId;

    const isDoctor =
        doctor &&
        conversation.doctorId === doctor.id;


    if (!isPatient && !isDoctor) {
        throw new Error(
            "You cannot access this conversation"
        );
    }


    // 4. Get messages
    const messages =
        await prisma.message.findMany({

            where: {
                conversationId,
            },

            orderBy: {
                createdAt: "asc",
            },
        });


    return messages;
};


// ========================================
// SEND MESSAGE
// ========================================

export const sendMessageService = async (
    conversationId: string,
    senderId: string,
    content: string
) => {

    // 1. Validate message
    if (!content || !content.trim()) {
        throw new Error(
            "Message cannot be empty"
        );
    }


    // 2. Find conversation
    const conversation =
        await prisma.conversation.findUnique({
            where: {
                id: conversationId,
            },
        });


    if (!conversation) {
        throw new Error(
            "Conversation not found"
        );
    }


    // 3. Check if sender is doctor
    const doctor =
        await prisma.doctor.findUnique({
            where: {
                userId: senderId,
            },
        });


    // 4. Check permission
    const isPatient =
        conversation.patientId === senderId;

    const isDoctor =
        doctor &&
        conversation.doctorId === doctor.id;


    if (!isPatient && !isDoctor) {
        throw new Error(
            "You cannot send messages in this conversation"
        );
    }


    // 5. Create message
    const message =
        await prisma.message.create({

            data: {
                conversationId,
                senderId,
                content: content.trim(),
            },

        });


    // 6. Update conversation time
    await prisma.conversation.update({

        where: {
            id: conversationId,
        },

        data: {
            updatedAt: new Date(),
        },

    });


    return message;
};


// ========================================
// MARK MESSAGE AS READ
// ========================================

export const markMessageReadService = async (
    messageId: string
) => {

    // Check message exists
    const existingMessage =
        await prisma.message.findUnique({
            where: {
                id: messageId,
            },
        });


    if (!existingMessage) {
        throw new Error(
            "Message not found"
        );
    }


    // Mark read
    const message =
        await prisma.message.update({

            where: {
                id: messageId,
            },

            data: {
                isRead: true,
            },

        });


    return message;
};