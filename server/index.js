import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
app.use(cors());

const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    methods: ["GET", "POST"],
  },
});

const rooms = new Map();

io.on("connection", (socket) => {
  console.log(`[connect] ${socket.id}`);

  socket.on("join-room", ({ roomId, userName, role }) => {
    socket.join(roomId);

    if (!rooms.has(roomId)) {
      rooms.set(roomId, new Map());
    }
    rooms.get(roomId).set(socket.id, { userName, role, socketId: socket.id });

    const participants = Array.from(rooms.get(roomId).values());
    socket.emit("room-joined", { roomId, participants });

    socket.to(roomId).emit("user-joined", {
      socketId: socket.id,
      userName,
      role,
    });

    console.log(`[join-room] ${userName} (${role}) -> ${roomId} | total: ${participants.length}`);
  });

  socket.on("offer", ({ roomId, offer, to }) => {
    socket.to(to).emit("offer", {
      offer,
      from: socket.id,
    });
  });

  socket.on("answer", ({ roomId, answer, to }) => {
    socket.to(to).emit("answer", {
      answer,
      from: socket.id,
    });
  });

  socket.on("ice-candidate", ({ roomId, candidate, to }) => {
    socket.to(to).emit("ice-candidate", {
      candidate,
      from: socket.id,
    });
  });

  socket.on("call-ended", ({ roomId }) => {
    socket.to(roomId).emit("call-ended", { from: socket.id });
  });

  socket.on("disconnect", () => {
    for (const [roomId, participants] of rooms.entries()) {
      if (participants.has(socket.id)) {
        participants.delete(socket.id);
        socket.to(roomId).emit("user-left", { socketId: socket.id });

        if (participants.size === 0) {
          rooms.delete(roomId);
        }

        console.log(`[disconnect] ${socket.id} left ${roomId}`);
      }
    }
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    rooms: rooms.size,
    connections: io.engine.clientsCount,
  });
});

const PORT = process.env.SIGNALING_PORT || 3001;
server.listen(PORT, () => {
  console.log(`GenBridge signaling server running on :${PORT}`);
});
