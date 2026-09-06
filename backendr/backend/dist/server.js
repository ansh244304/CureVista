"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const socket_io_1 = require("socket.io");
const app_1 = __importDefault(require("./app"));
const server = http_1.default.createServer(app_1.default);
const io = new socket_io_1.Server(server, {
    cors: {
        origin: [
            "http://localhost:5173",
            "http://192.168.29.94:5173",
        ],
        credentials: true,
    },
});
io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);
    socket.on("join-video-room", (roomId) => {
        console.log(`${socket.id} joined ${roomId}`);
        socket.join(roomId);
        socket.to(roomId).emit("user-joined", {
            socketId: socket.id,
        });
    });
    socket.on("offer", ({ roomId, offer }) => {
        socket.to(roomId).emit("offer", {
            offer,
        });
    });
    socket.on("answer", ({ roomId, answer }) => {
        socket.to(roomId).emit("answer", {
            answer,
        });
    });
    socket.on("ice-candidate", ({ roomId, candidate }) => {
        socket.to(roomId).emit("ice-candidate", {
            candidate,
        });
    });
    socket.on("leave-room", (roomId) => {
        socket.leave(roomId);
        socket.to(roomId).emit("user-left");
    });
    socket.on("disconnect", () => {
        console.log("Socket disconnected:", socket.id);
    });
});
server.listen(5000, "0.0.0.0", () => {
    console.log("CureVista backend running on port 5000");
});
