import http from "http";
import { Server } from "socket.io";
import app from "./app";

const server = http.createServer(app);

const io = new Server(server, {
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

    socket.on(
        "join-video-room",
        (roomId: string) => {
            console.log(
                `${socket.id} joined ${roomId}`
            );

            socket.join(roomId);

            socket.to(roomId).emit(
                "user-joined",
                {
                    socketId: socket.id,
                }
            );
        }
    );

    socket.on(
        "offer",
        ({ roomId, offer }) => {
            socket.to(roomId).emit(
                "offer",
                {
                    offer,
                }
            );
        }
    );

    socket.on(
        "answer",
        ({ roomId, answer }) => {
            socket.to(roomId).emit(
                "answer",
                {
                    answer,
                }
            );
        }
    );

    socket.on(
        "ice-candidate",
        ({ roomId, candidate }) => {
            socket.to(roomId).emit(
                "ice-candidate",
                {
                    candidate,
                }
            );
        }
    );

    socket.on(
        "leave-room",
        (roomId: string) => {
            socket.leave(roomId);

            socket.to(roomId).emit(
                "user-left"
            );
        }
    );

    socket.on("disconnect", () => {
        console.log(
            "Socket disconnected:",
            socket.id
        );
    });
});

server.listen(5000, "0.0.0.0", () => {
    console.log(
        "CureVista backend running on port 5000"
    );
});