"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { io } from "socket.io-client";

const ICE_SERVERS = [
  { urls: "stun:stun.l.google.com:19302" },
  { urls: "stun:stun1.l.google.com:19302" },
  { urls: "stun:stun2.l.google.com:19302" },
];

const SIGNALING_URL =
  typeof window !== "undefined"
    ? process.env.NEXT_PUBLIC_SIGNALING_URL || "http://localhost:3001"
    : "";

export function useWebRTC({ roomId, userName, role, enabled = true }) {
  const [localStream, setLocalStream] = useState(null);
  const [remoteStream, setRemoteStream] = useState(null);
  const [connectionState, setConnectionState] = useState("new");
  const [isConnected, setIsConnected] = useState(false);
  const [remoteUser, setRemoteUser] = useState(null);

  const socketRef = useRef(null);
  const pcRef = useRef(null);
  const localStreamRef = useRef(null);
  const pendingCandidates = useRef([]);

  const cleanup = useCallback(() => {
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
    }
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
    }
    setLocalStream(null);
    setRemoteStream(null);
    setConnectionState("closed");
    setIsConnected(false);
    setRemoteUser(null);
  }, []);

  const createPeerConnection = useCallback(
    (socket, targetSocketId) => {
      const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
      pcRef.current = pc;

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit("ice-candidate", {
            roomId,
            candidate: event.candidate,
            to: targetSocketId,
          });
        }
      };

      pc.oniceconnectionstatechange = () => {
        setConnectionState(pc.iceConnectionState);
        if (
          pc.iceConnectionState === "connected" ||
          pc.iceConnectionState === "completed"
        ) {
          setIsConnected(true);
        } else if (
          pc.iceConnectionState === "disconnected" ||
          pc.iceConnectionState === "failed"
        ) {
          setIsConnected(false);
        }
      };

      pc.ontrack = (event) => {
        const [stream] = event.streams;
        setRemoteStream(stream);
      };

      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => {
          pc.addTrack(track, localStreamRef.current);
        });
      }

      return pc;
    },
    [roomId]
  );

  useEffect(() => {
    if (!enabled || !roomId) return;

    let mounted = true;

    async function init() {
      let stream = null;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
      } catch (err) {
        console.warn("getUserMedia failed, trying audio only:", err);
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: false,
            audio: true,
          });
        } catch (err2) {
          console.warn("Media access denied:", err2);
        }
      }

      if (!mounted) {
        if (stream) stream.getTracks().forEach((t) => t.stop());
        return;
      }

      if (stream) {
        localStreamRef.current = stream;
        setLocalStream(stream);
      }

      const socket = io(SIGNALING_URL, {
        transports: ["websocket", "polling"],
        reconnection: true,
        reconnectionAttempts: 5,
      });
      socketRef.current = socket;

      socket.on("connect", () => {
        socket.emit("join-room", { roomId, userName, role });
      });

      socket.on("user-joined", async ({ socketId, userName: remName, role: remRole }) => {
        if (!mounted) return;
        setRemoteUser({ socketId, userName: remName, role: remRole });

        const pc = createPeerConnection(socket, socketId);
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);

        socket.emit("offer", { roomId, offer, to: socketId });
      });

      socket.on("offer", async ({ offer, from }) => {
        if (!mounted) return;

        const pc = createPeerConnection(socket, from);
        await pc.setRemoteDescription(new RTCSessionDescription(offer));

        for (const candidate of pendingCandidates.current) {
          await pc.addIceCandidate(new RTCIceCandidate(candidate));
        }
        pendingCandidates.current = [];

        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);

        socket.emit("answer", { roomId, answer, to: from });
      });

      socket.on("answer", async ({ answer }) => {
        if (!mounted) return;
        if (pcRef.current && pcRef.current.signalingState === "have-local-offer") {
          await pcRef.current.setRemoteDescription(
            new RTCSessionDescription(answer)
          );

          for (const candidate of pendingCandidates.current) {
            await pcRef.current.addIceCandidate(new RTCIceCandidate(candidate));
          }
          pendingCandidates.current = [];
        }
      });

      socket.on("ice-candidate", async ({ candidate }) => {
        if (!mounted) return;
        if (pcRef.current && pcRef.current.remoteDescription) {
          await pcRef.current.addIceCandidate(new RTCIceCandidate(candidate));
        } else {
          pendingCandidates.current.push(candidate);
        }
      });

      socket.on("user-left", () => {
        if (!mounted) return;
        setRemoteStream(null);
        setIsConnected(false);
        setRemoteUser(null);
        if (pcRef.current) {
          pcRef.current.close();
          pcRef.current = null;
        }
      });

      socket.on("call-ended", () => {
        if (!mounted) return;
        setRemoteStream(null);
        setIsConnected(false);
      });

      socket.on("room-joined", ({ participants }) => {
        const other = participants.find((p) => p.socketId !== socket.id);
        if (other) {
          setRemoteUser(other);
        }
      });
    }

    init();

    return () => {
      mounted = false;
      cleanup();
    };
  }, [enabled, roomId, userName, role, createPeerConnection, cleanup]);

  const endCall = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.emit("call-ended", { roomId });
    }
    cleanup();
  }, [roomId, cleanup]);

  const toggleMute = useCallback(
    (muted) => {
      if (localStreamRef.current) {
        localStreamRef.current.getAudioTracks().forEach((t) => {
          t.enabled = !muted;
        });
      }
    },
    []
  );

  const toggleVideo = useCallback(
    (videoOff) => {
      if (localStreamRef.current) {
        localStreamRef.current.getVideoTracks().forEach((t) => {
          t.enabled = !videoOff;
        });
      }
    },
    []
  );

  return {
    localStream,
    remoteStream,
    connectionState,
    isConnected,
    remoteUser,
    endCall,
    toggleMute,
    toggleVideo,
  };
}
