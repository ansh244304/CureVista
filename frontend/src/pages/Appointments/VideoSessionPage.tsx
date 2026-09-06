/* eslint-disable react-hooks/refs */

import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { io, Socket } from "socket.io-client";

import {
    IconMicrophone,
    IconMicrophoneOff,
    IconVideo,
    IconVideoOff,
    IconPhoneOff,
} from "@tabler/icons-react";

import api from "../../api/axios";

interface VideoSessionResponse {
    success: boolean;
    session: {
        id: string;
        appointmentId: string;
        roomId: string;
    };
}

// ============================================================
// SOCKET URL
// ============================================================

const SOCKET_URL =
    `${window.location.protocol}//${window.location.hostname}:5000`;

export default function VideoSessionPage() {
    const { appointmentId } = useParams<{
        appointmentId: string;
    }>();

    const navigate = useNavigate();

    // ============================================================
    // REFS
    // ============================================================

    const socketRef = useRef<Socket | null>(null);

    const localVideoRef =
        useRef<HTMLVideoElement>(null);

    const remoteVideoRef =
        useRef<HTMLVideoElement>(null);

    const localStreamRef =
        useRef<MediaStream | null>(null);

    const peerConnectionRef =
        useRef<RTCPeerConnection | null>(null);

    const roomIdRef =
        useRef<string | null>(null);

    /*
     * Every start gets a unique ID.
     *
     * This prevents an old async startVideo()
     * from modifying a newer call.
     */
    const sessionIdRef = useRef(0);

    /*
     * ICE candidates can arrive before
     * remoteDescription is set.
     */
    const pendingIceCandidatesRef =
        useRef<RTCIceCandidateInit[]>([]);

    /*
     * Prevent duplicate offers.
     */
    const makingOfferRef = useRef(false);

    // ============================================================
    // STATE
    // ============================================================

    const [connected, setConnected] =
        useState(false);

    const [micOn, setMicOn] =
        useState(true);

    const [cameraOn, setCameraOn] =
        useState(true);

    const [loading, setLoading] =
        useState(true);

    const [error, setError] =
        useState("");

    /*
     * IMPORTANT:
     *
     * Stream is stored in state so React can render
     * the video elements before we attach the stream.
     */
    const [localStream, setLocalStream] =
        useState<MediaStream | null>(null);

    const [remoteStream, setRemoteStream] =
        useState<MediaStream | null>(null);

    // ============================================================
    // ATTACH LOCAL VIDEO
    // ============================================================

    useEffect(() => {
        const video = localVideoRef.current;

        if (!video) {
            return;
        }

        if (!localStream) {
            video.srcObject = null;
            return;
        }

        video.srcObject = localStream;

        void video.play().catch((err) => {
            if (err?.name !== "AbortError") {
                console.warn(
                    "Local video play warning:",
                    err
                );
            }
        });
    }, [localStream]);

    // ============================================================
    // ATTACH REMOTE VIDEO
    // ============================================================

    useEffect(() => {
        const video = remoteVideoRef.current;

        if (!video) {
            return;
        }

        if (!remoteStream) {
            video.srcObject = null;
            return;
        }

        video.srcObject = remoteStream;

        void video.play().catch((err) => {
            if (err?.name !== "AbortError") {
                console.warn(
                    "Remote video play warning:",
                    err
                );
            }
        });
    }, [remoteStream]);

    // ============================================================
    // START VIDEO ON PAGE LOAD
    // ============================================================

    useEffect(() => {
        if (!appointmentId) {
            setError("Invalid appointment");
            setLoading(false);
            return;
        }

        /*
         * Create a new session ID.
         */
        const currentSessionId =
            ++sessionIdRef.current;

        void startVideo(currentSessionId);

        /*
         * IMPORTANT:
         *
         * React StrictMode runs effect cleanup during
         * development. Invalidate this async operation.
         */
        return () => {
            if (
                sessionIdRef.current ===
                currentSessionId
            ) {
                sessionIdRef.current++;

                cleanup();
            }
        };

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [appointmentId]);

    // ============================================================
    // START VIDEO
    // ============================================================

    const startVideo = async (
        currentSessionId: number
    ) => {
        try {
            setLoading(true);
            setError("");

            console.log(
                "Starting video session..."
            );

            console.log(
                "Socket URL:",
                SOCKET_URL
            );

            // ====================================================
            // 1. CHECK APPOINTMENT
            // ====================================================

            if (!appointmentId) {
                throw new Error(
                    "Appointment ID is missing"
                );
            }

            // ====================================================
            // 2. CREATE / GET VIDEO SESSION
            // ====================================================

            const response =
                await api.post<VideoSessionResponse>(
                    "/video-sessions",
                    {
                        appointmentId,
                    }
                );

            /*
             * The component may have been cleaned up
             * while the API request was running.
             */
            if (
                currentSessionId !==
                sessionIdRef.current
            ) {
                return;
            }

            const roomId =
                response.data.session.roomId;

            roomIdRef.current = roomId;

            console.log(
                "Video room:",
                roomId
            );

            // ====================================================
            // 3. SECURE CONTEXT
            // ====================================================

            if (!window.isSecureContext) {
                throw new Error(
                    "Camera and microphone require HTTPS or localhost. " +
                    "For LAN testing, use Chrome secure-origin testing mode."
                );
            }

            // ====================================================
            // 4. MEDIA DEVICE CHECK
            // ====================================================

            if (
                !navigator.mediaDevices ||
                !navigator.mediaDevices.getUserMedia
            ) {
                throw new Error(
                    "Camera and microphone access is unavailable."
                );
            }

            // ====================================================
            // 5. GET CAMERA + MICROPHONE
            // ====================================================

            console.log(
                "Requesting camera and microphone..."
            );

            const stream =
                await navigator.mediaDevices.getUserMedia(
                    {
                        video: true,
                        audio: true,
                    }
                );

            /*
             * Check again after getUserMedia.
             */
            if (
                currentSessionId !==
                sessionIdRef.current
            ) {
                stream
                    .getTracks()
                    .forEach((track) =>
                        track.stop()
                    );

                return;
            }

            console.log(
                "Camera and microphone started"
            );

            localStreamRef.current =
                stream;

            setLocalStream(stream);

            // ====================================================
            // 6. CREATE PEER CONNECTION
            // ====================================================

            const peerConnection =
                new RTCPeerConnection({
                    iceServers: [
                        {
                            urls:
                                "stun:stun.l.google.com:19302",
                        },
                    ],
                });

            peerConnectionRef.current =
                peerConnection;

            console.log(
                "RTCPeerConnection created"
            );

            // ====================================================
            // 7. ADD LOCAL TRACKS
            // ====================================================

            stream
                .getTracks()
                .forEach((track) => {
                    peerConnection.addTrack(
                        track,
                        stream
                    );
                });

            console.log(
                "Local tracks added"
            );

            // ====================================================
            // 8. SOCKET.IO
            // ====================================================

            const socket = io(SOCKET_URL, {
                withCredentials: true,

                transports: [
                    "polling",
                    "websocket",
                ],

                reconnection: true,
            });

            socketRef.current = socket;

            // ====================================================
            // 9. REMOTE TRACK
            // ====================================================

            peerConnection.ontrack =
                (event) => {
                    console.log(
                        "Remote track received:",
                        event.track.kind
                    );

                    const incomingStream =
                        event.streams[0];

                    if (!incomingStream) {
                        console.warn(
                            "No remote stream received"
                        );

                        return;
                    }

                    setRemoteStream(
                        incomingStream
                    );
                };

            // ====================================================
            // 10. ICE CANDIDATE
            // ====================================================

            peerConnection.onicecandidate =
                (event) => {
                    if (
                        !event.candidate
                    ) {
                        return;
                    }

                    const currentSocket =
                        socketRef.current;

                    const currentRoom =
                        roomIdRef.current;

                    if (
                        !currentSocket ||
                        !currentRoom
                    ) {
                        return;
                    }

                    console.log(
                        "Sending ICE candidate"
                    );

                    currentSocket.emit(
                        "ice-candidate",
                        {
                            roomId:
                                currentRoom,

                            candidate:
                                event.candidate,
                        }
                    );
                };

            // ====================================================
            // 11. ICE CONNECTION STATE
            // ====================================================

            peerConnection
                .oniceconnectionstatechange =
                () => {
                    console.log(
                        "ICE connection state:",
                        peerConnection
                            .iceConnectionState
                    );

                    if (
                        peerConnection
                            .iceConnectionState ===
                        "failed"
                    ) {
                        console.error(
                            "ICE connection failed"
                        );
                    }
                };

            // ====================================================
            // 12. PEER CONNECTION STATE
            // ====================================================

            peerConnection
                .onconnectionstatechange =
                () => {
                    console.log(
                        "Peer connection state:",
                        peerConnection
                            .connectionState
                    );

                    if (
                        peerConnection
                            .connectionState ===
                        "connected"
                    ) {
                        console.log(
                            "WebRTC CONNECTED"
                        );
                    }

                    if (
                        peerConnection
                            .connectionState ===
                        "failed"
                    ) {
                        console.error(
                            "WebRTC connection FAILED"
                        );
                    }

                    if (
                        peerConnection
                            .connectionState ===
                        "disconnected"
                    ) {
                        console.warn(
                            "WebRTC disconnected"
                        );
                    }
                };

            // ====================================================
            // 13. SOCKET CONNECT
            // ====================================================

            socket.on(
                "connect",
                () => {
                    /*
                     * Ignore if this is an old session.
                     */
                    if (
                        currentSessionId !==
                        sessionIdRef.current
                    ) {
                        return;
                    }

                    console.log(
                        "Socket connected:",
                        socket.id
                    );

                    setConnected(true);

                    console.log(
                        "Joining room:",
                        roomId
                    );

                    socket.emit(
                        "join-video-room",
                        roomId
                    );

                    setLoading(false);
                }
            );

            // ====================================================
            // 14. SOCKET CONNECT ERROR
            // ====================================================

            socket.on(
                "connect_error",
                (err) => {
                    console.error(
                        "Socket connection error:",
                        err
                    );

                    setConnected(false);
                }
            );

            // ====================================================
            // 15. SOCKET DISCONNECT
            // ====================================================

            socket.on(
                "disconnect",
                (reason) => {
                    console.log(
                        "Socket disconnected:",
                        reason
                    );

                    setConnected(false);
                }
            );

            // ====================================================
            // 16. OTHER USER JOINED
            // ====================================================

            /*
             * IMPORTANT:
             *
             * Only the user who was already inside
             * the room creates the OFFER.
             *
             * The newly joined user waits for the offer.
             */
            socket.on(
                "user-joined",
                async ({
                    socketId,
                }: {
                    socketId: string;
                }) => {
                    console.log(
                        "Other user joined:",
                        socketId
                    );

                    /*
                     * Make sure this is still
                     * the active session.
                     */
                    if (
                        currentSessionId !==
                        sessionIdRef.current
                    ) {
                        return;
                    }

                    /*
                     * Make sure peer is alive.
                     */
                    if (
                        peerConnection.connectionState ===
                        "closed" ||
                        peerConnection.signalingState ===
                        "closed"
                    ) {
                        console.error(
                            "Cannot create offer: PeerConnection is closed"
                        );

                        return;
                    }

                    /*
                     * Prevent duplicate offer.
                     */
                    if (
                        makingOfferRef.current
                    ) {
                        console.log(
                            "Already making offer"
                        );

                        return;
                    }

                    /*
                     * Offer can only be created
                     * from stable state.
                     */
                    if (
                        peerConnection.signalingState !==
                        "stable"
                    ) {
                        console.log(
                            "Skipping offer. Current signaling state:",
                            peerConnection
                                .signalingState
                        );

                        return;
                    }

                    try {
                        makingOfferRef.current =
                            true;

                        console.log(
                            "Creating offer..."
                        );

                        const offer =
                            await peerConnection.createOffer();

                        /*
                         * Check session after await.
                         */
                        if (
                            currentSessionId !==
                            sessionIdRef.current
                        ) {
                            return;
                        }

                        await peerConnection
                            .setLocalDescription(
                                offer
                            );

                        console.log(
                            "Sending offer"
                        );

                        socket.emit(
                            "offer",
                            {
                                roomId,
                                offer:
                                    peerConnection
                                        .localDescription,
                            }
                        );
                    } catch (err) {
                        console.error(
                            "Offer error:",
                            err
                        );
                    } finally {
                        makingOfferRef.current =
                            false;
                    }
                }
            );

            // ====================================================
            // 17. RECEIVE OFFER
            // ====================================================

            socket.on(
                "offer",
                async ({
                    offer,
                }: {
                    offer:
                        RTCSessionDescriptionInit;
                }) => {
                    console.log(
                        "Offer received"
                    );

                    if (
                        currentSessionId !==
                        sessionIdRef.current
                    ) {
                        return;
                    }

                    /*
                     * We should only receive an offer
                     * while our signaling state is stable.
                     */
                    if (
                        peerConnection.signalingState !==
                        "stable"
                    ) {
                        console.log(
                            "Ignoring offer. Current state:",
                            peerConnection
                                .signalingState
                        );

                        return;
                    }

                    try {
                        await peerConnection
                            .setRemoteDescription(
                                new RTCSessionDescription(
                                    offer
                                )
                            );

                        console.log(
                            "Remote offer set"
                        );

                        /*
                         * Add ICE candidates that
                         * arrived before offer.
                         */
                        await flushPendingIceCandidates(
                            peerConnection
                        );

                        const answer =
                            await peerConnection.createAnswer();

                        await peerConnection
                            .setLocalDescription(
                                answer
                            );

                        console.log(
                            "Sending answer"
                        );

                        socket.emit(
                            "answer",
                            {
                                roomId,
                                answer:
                                    peerConnection
                                        .localDescription,
                            }
                        );
                    } catch (err) {
                        console.error(
                            "Answer error:",
                            err
                        );
                    }
                }
            );

            // ====================================================
            // 18. RECEIVE ANSWER
            // ====================================================

            socket.on(
                "answer",
                async ({
                    answer,
                }: {
                    answer:
                        RTCSessionDescriptionInit;
                }) => {
                    console.log(
                        "Answer received"
                    );

                    if (
                        currentSessionId !==
                        sessionIdRef.current
                    ) {
                        return;
                    }

                    /*
                     * Answer is valid only after
                     * we have sent an offer.
                     */
                    if (
                        peerConnection.signalingState !==
                        "have-local-offer"
                    ) {
                        console.log(
                            "Ignoring answer. Current state:",
                            peerConnection
                                .signalingState
                        );

                        return;
                    }

                    try {
                        await peerConnection
                            .setRemoteDescription(
                                new RTCSessionDescription(
                                    answer
                                )
                            );

                        console.log(
                            "Remote answer set"
                        );

                        await flushPendingIceCandidates(
                            peerConnection
                        );
                    } catch (err) {
                        console.error(
                            "Set answer error:",
                            err
                        );
                    }
                }
            );

            // ====================================================
            // 19. RECEIVE ICE CANDIDATE
            // ====================================================

            socket.on(
                "ice-candidate",
                async ({
                    candidate,
                }: {
                    candidate:
                        RTCIceCandidateInit;
                }) => {
                    if (!candidate) {
                        return;
                    }

                    if (
                        currentSessionId !==
                        sessionIdRef.current
                    ) {
                        return;
                    }

                    try {
                        /*
                         * Remote description is not
                         * ready yet.
                         *
                         * Store ICE candidate.
                         */
                        if (
                            !peerConnection.remoteDescription
                        ) {
                            console.log(
                                "Queueing ICE candidate"
                            );

                            pendingIceCandidatesRef
                                .current
                                .push(candidate);

                            return;
                        }

                        console.log(
                            "Adding ICE candidate"
                        );

                        await peerConnection
                            .addIceCandidate(
                                new RTCIceCandidate(
                                    candidate
                                )
                            );
                    } catch (err) {
                        console.error(
                            "ICE error:",
                            err
                        );
                    }
                }
            );

            // ====================================================
            // 20. USER LEFT
            // ====================================================

            socket.on(
                "user-left",
                () => {
                    console.log(
                        "Other user left"
                    );

                    setRemoteStream(null);

                    if (
                        remoteVideoRef.current
                    ) {
                        remoteVideoRef.current
                            .srcObject = null;
                    }

                    /*
                     * Close old peer.
                     */
                    if (
                        peerConnectionRef.current
                    ) {
                        peerConnectionRef.current
                            .close();

                        peerConnectionRef.current =
                            null;
                    }
                }
            );

            /*
             * Socket might already be connected
             * before the listener is registered.
             */
            if (socket.connected) {
                console.log(
                    "Socket already connected"
                );

                setConnected(true);

                socket.emit(
                    "join-video-room",
                    roomId
                );

                setLoading(false);
            }
        } catch (err: unknown) {
            console.error(
                "VIDEO SESSION ERROR:",
                err
            );

            /*
             * Don't show an error for an old session.
             */
            if (
                currentSessionId !==
                sessionIdRef.current
            ) {
                return;
            }

            let message =
                "Unable to start video session";

            if (
                typeof err === "object" &&
                err !== null &&
                "message" in err
            ) {
                const errorWithMessage =
                    err as {
                        message?: string;
                    };

                if (
                    errorWithMessage.message
                ) {
                    message =
                        errorWithMessage.message;
                }
            }

            setError(message);
            setLoading(false);
        }
    };

    // ============================================================
    // FLUSH ICE CANDIDATES
    // ============================================================

    const flushPendingIceCandidates =
        async (
            peerConnection: RTCPeerConnection
        ) => {
            const candidates =
                pendingIceCandidatesRef
                    .current;

            if (
                candidates.length === 0
            ) {
                return;
            }

            console.log(
                "Processing pending ICE candidates:",
                candidates.length
            );

            pendingIceCandidatesRef.current =
                [];

            for (
                const candidate of candidates
            ) {
                try {
                    await peerConnection
                        .addIceCandidate(
                            new RTCIceCandidate(
                                candidate
                            )
                        );
                } catch (err) {
                    console.error(
                        "Pending ICE error:",
                        err
                    );
                }
            }
        };

    // ============================================================
    // MICROPHONE
    // ============================================================

    const toggleMicrophone = () => {
        const stream =
            localStreamRef.current;

        if (!stream) {
            return;
        }

        const audioTracks =
            stream.getAudioTracks();

        audioTracks.forEach((track) => {
            track.enabled =
                !track.enabled;
        });

        setMicOn(
            audioTracks.some(
                (track) =>
                    track.enabled
            )
        );
    };

    // ============================================================
    // CAMERA
    // ============================================================

    const toggleCamera = () => {
        const stream =
            localStreamRef.current;

        if (!stream) {
            return;
        }

        const videoTracks =
            stream.getVideoTracks();

        videoTracks.forEach((track) => {
            track.enabled =
                !track.enabled;
        });

        setCameraOn(
            videoTracks.some(
                (track) =>
                    track.enabled
            )
        );
    };

    // ============================================================
    // END CALL
    // ============================================================

    const endCall = () => {
        /*
         * Invalidate any running async startVideo().
         */
        sessionIdRef.current++;

        cleanup();

        navigate("/appointments");
    };

    // ============================================================
    // CLEANUP
    // ============================================================

    const cleanup = () => {
        console.log(
            "Cleaning up video call..."
        );

        // --------------------------------------------------------
        // STOP CAMERA + MICROPHONE
        // --------------------------------------------------------

        if (
            localStreamRef.current
        ) {
            localStreamRef.current
                .getTracks()
                .forEach((track) => {
                    track.stop();
                });

            localStreamRef.current =
                null;
        }

        setLocalStream(null);
        setRemoteStream(null);

        // --------------------------------------------------------
        // CLEAR LOCAL VIDEO
        // --------------------------------------------------------

        if (
            localVideoRef.current
        ) {
            localVideoRef.current
                .srcObject = null;
        }

        // --------------------------------------------------------
        // CLEAR REMOTE VIDEO
        // --------------------------------------------------------

        if (
            remoteVideoRef.current
        ) {
            remoteVideoRef.current
                .srcObject = null;
        }

        // --------------------------------------------------------
        // CLOSE PEER CONNECTION
        // --------------------------------------------------------

        if (
            peerConnectionRef.current
        ) {
            peerConnectionRef.current
                .ontrack = null;

            peerConnectionRef.current
                .onicecandidate = null;

            peerConnectionRef.current
                .onconnectionstatechange =
                null;

            peerConnectionRef.current
                .oniceconnectionstatechange =
                null;

            peerConnectionRef.current
                .close();

            peerConnectionRef.current =
                null;
        }

        // --------------------------------------------------------
        // CLEAR ICE
        // --------------------------------------------------------

        pendingIceCandidatesRef.current =
            [];

        makingOfferRef.current =
            false;

        // --------------------------------------------------------
        // DISCONNECT SOCKET
        // --------------------------------------------------------

        if (
            socketRef.current
        ) {
            const socket =
                socketRef.current;

            if (
                roomIdRef.current
            ) {
                socket.emit(
                    "leave-room",
                    roomIdRef.current
                );
            }

            socket.removeAllListeners();

            socket.disconnect();

            socketRef.current =
                null;
        }

        // --------------------------------------------------------
        // RESET
        // --------------------------------------------------------

        roomIdRef.current =
            null;

        setConnected(false);
    };

    // ============================================================
    // ERROR SCREEN
    // ============================================================

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
                <div className="max-w-md rounded-2xl bg-slate-900 p-8 text-center">

                    <h2 className="text-xl font-bold text-red-400">
                        Unable to start call
                    </h2>

                    <p className="mt-3 text-sm text-slate-400">
                        {error}
                    </p>

                    <button
                        onClick={() =>
                            navigate(
                                "/appointments"
                            )
                        }
                        className="mt-6 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold hover:bg-teal-700"
                    >
                        Back to Appointments
                    </button>

                </div>
            </div>
        );
    }

    // ============================================================
    // VIDEO UI
    // ============================================================

    return (
        <div className="relative min-h-screen bg-slate-950">

            {/* ================================================= */}
            {/* HEADER */}
            {/* ================================================= */}

            <div className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-6 py-5">

                <div>

                    <h1 className="text-lg font-semibold text-white">
                        CureVista Video Consultation
                    </h1>

                    <p className="mt-1 text-xs text-slate-400">
                        {loading
                            ? "Starting camera..."
                            : connected
                                ? "Connected to signaling server"
                                : "Connecting..."}
                    </p>

                </div>

                <div className="rounded-full bg-slate-800 px-4 py-2 text-xs text-slate-300">
                    Room:{" "}
                    {roomIdRef.current ||
                        "Connecting..."}
                </div>

            </div>

            {/* ================================================= */}
            {/* REMOTE VIDEO */}
            {/* ================================================= */}

            <div className="flex min-h-screen items-center justify-center p-6">

                <div className="relative h-[75vh] w-full max-w-6xl overflow-hidden rounded-3xl bg-slate-900">

                    <video
                        ref={remoteVideoRef}
                        autoPlay
                        playsInline
                        className="h-full w-full object-cover"
                    />

                    {/* ========================================= */}
                    {/* WAITING */}
                    {/* ========================================= */}

                    {!remoteStream && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">

                            <div className="text-center">

                                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-800 text-3xl text-white">
                                    👤
                                </div>

                                <p className="mt-4 text-sm text-slate-400">
                                    Waiting for the other participant...
                                </p>

                            </div>

                        </div>
                    )}

                    {/* ========================================= */}
                    {/* LOCAL VIDEO */}
                    {/* ========================================= */}

                    <div className="absolute bottom-5 right-5 h-40 w-56 overflow-hidden rounded-2xl border-2 border-slate-700 bg-black shadow-2xl">

                        <video
                            ref={localVideoRef}
                            autoPlay
                            muted
                            playsInline
                            className="h-full w-full object-cover"
                        />

                    </div>

                </div>

            </div>

            {/* ================================================= */}
            {/* CONTROLS */}
            {/* ================================================= */}

            <div className="absolute bottom-8 left-0 right-0 z-30 flex justify-center">

                <div className="flex items-center gap-4 rounded-2xl bg-slate-900/95 px-6 py-4 shadow-2xl">

                    {/* MICROPHONE */}

                    <button
                        onClick={
                            toggleMicrophone
                        }
                        className={`flex h-12 w-12 items-center justify-center rounded-full ${
                            micOn
                                ? "bg-slate-700"
                                : "bg-red-500"
                        } text-white transition hover:scale-105`}
                    >
                        {micOn ? (
                            <IconMicrophone />
                        ) : (
                            <IconMicrophoneOff />
                        )}
                    </button>

                    {/* CAMERA */}

                    <button
                        onClick={
                            toggleCamera
                        }
                        className={`flex h-12 w-12 items-center justify-center rounded-full ${
                            cameraOn
                                ? "bg-slate-700"
                                : "bg-red-500"
                        } text-white transition hover:scale-105`}
                    >
                        {cameraOn ? (
                            <IconVideo />
                        ) : (
                            <IconVideoOff />
                        )}
                    </button>

                    {/* END CALL */}

                    <button
                        onClick={endCall}
                        className="flex h-12 w-14 items-center justify-center rounded-full bg-red-600 text-white transition hover:scale-105 hover:bg-red-700"
                    >
                        <IconPhoneOff />
                    </button>

                </div>

            </div>

        </div>
    );
}