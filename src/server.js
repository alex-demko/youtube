import express from "express";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createAdapter } from "@socket.io/redis-adapter";
import { Server } from "socket.io";
import { Redis } from "ioredis";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PORT = Number(process.env.PORT ?? 3000);
const INSTANCE_ID = process.env.INSTANCE_ID ?? `node-${process.pid}`;
const REDIS_URL = process.env.REDIS_URL ?? "redis://localhost:6379";
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? "*";
const ROOM_TTL_SECONDS = Number(process.env.ROOM_TTL_SECONDS ?? 60 * 60 * 6);
const MAX_DOCUMENT_LENGTH = Number(process.env.MAX_DOCUMENT_LENGTH ?? 40_000);
const DISABLE_REDIS_ADAPTER = process.env.DISABLE_REDIS_ADAPTER === "true";
const BACKBONE_MODE = DISABLE_REDIS_ADAPTER ? "local-only" : "redis-pubsub";

const redisOptions = {
  lazyConnect: true,
  maxRetriesPerRequest: null,
  retryStrategy(times) {
    return Math.min(times * 50, 2_000);
  }
};

const pubClient = new Redis(REDIS_URL, redisOptions);
const subClient = DISABLE_REDIS_ADAPTER ? null : pubClient.duplicate();

pubClient.on("error", (error) => {
  console.error(`[${INSTANCE_ID}] Redis publisher error`, error);
});

subClient?.on("error", (error) => {
  console.error(`[${INSTANCE_ID}] Redis subscriber error`, error);
});

await Promise.all([pubClient.connect(), subClient?.connect()].filter(Boolean));

const app = express();
const server = http.createServer(app);
const socketOptions = {
  cors: {
    origin: CLIENT_ORIGIN
  },
  maxHttpBufferSize: 1e6,
  pingInterval: 20_000,
  pingTimeout: 20_000
};

if (!DISABLE_REDIS_ADAPTER) {
  socketOptions.adapter = createAdapter(pubClient, subClient, {
    key: "yt-collab",
    publishOnSpecificResponseChannel: true,
    requestsTimeout: 3_000
  });
}

const io = new Server(server, socketOptions);

app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/health", (_request, response) => {
  response.json({
    ok: true,
    instanceId: INSTANCE_ID,
    redis: pubClient.status,
    backboneMode: BACKBONE_MODE
  });
});

app.get("/api/instance", (_request, response) => {
  response.json({ instanceId: INSTANCE_ID, backboneMode: BACKBONE_MODE });
});

io.on("connection", (socket) => {
  const uid = sanitizeId(socket.handshake.query.uid ?? socket.id);

  socket.data.uid = uid;
  socket.data.instanceId = INSTANCE_ID;
  socket.emit("session:ready", {
    socketId: socket.id,
    uid,
    instanceId: INSTANCE_ID,
    backboneMode: BACKBONE_MODE,
    transport: socket.conn.transport.name
  });

  socket.on("room:join", async (payload, ack) => {
    try {
      const roomId = sanitizeId(payload?.roomId ?? "demo-room");
      const userName = sanitizeName(payload?.userName ?? "Guest");

      if (socket.data.roomId) {
        await socket.leave(socket.data.roomId);
        await broadcastPresence(socket.data.roomId);
      }

      socket.data.roomId = roomId;
      socket.data.userName = userName;
      await socket.join(roomId);

      const snapshot = await getRoomSnapshot(roomId);
      socket.emit("document:snapshot", snapshot);
      await broadcastPresence(roomId);

      ack?.({ ok: true, roomId, instanceId: INSTANCE_ID });
    } catch (error) {
      console.error(`[${INSTANCE_ID}] room join failed`, error);
      ack?.({ ok: false, error: "room_join_failed" });
    }
  });

  socket.on("document:update", async (payload, ack) => {
    try {
      const roomId = socket.data.roomId;

      if (!roomId) {
        ack?.({ ok: false, error: "join_room_first" });
        return;
      }

      const content = String(payload?.content ?? "").slice(0, MAX_DOCUMENT_LENGTH);
      const sentAt = Number(payload?.sentAt ?? Date.now());
      const version = await pubClient.incr(versionKey(roomId));
      const update = {
        roomId,
        version,
        content,
        clientId: socket.id,
        uid: socket.data.uid,
        userName: socket.data.userName,
        instanceId: INSTANCE_ID,
        sentAt,
        serverReceivedAt: Date.now()
      };

      await pubClient
        .multi()
        .set(snapshotKey(roomId), JSON.stringify(update), "EX", ROOM_TTL_SECONDS)
        .expire(versionKey(roomId), ROOM_TTL_SECONDS)
        .exec();

      io.to(roomId).emit("document:updated", update);
      ack?.({ ok: true, version, instanceId: INSTANCE_ID });
    } catch (error) {
      console.error(`[${INSTANCE_ID}] document update failed`, error);
      ack?.({ ok: false, error: "document_update_failed" });
    }
  });

  socket.on("cursor:move", (payload) => {
    const roomId = socket.data.roomId;

    if (!roomId) {
      return;
    }

    socket.to(roomId).emit("cursor:moved", {
      roomId,
      clientId: socket.id,
      uid: socket.data.uid,
      userName: socket.data.userName,
      instanceId: INSTANCE_ID,
      selectionStart: Number(payload?.selectionStart ?? 0),
      selectionEnd: Number(payload?.selectionEnd ?? 0),
      sentAt: Number(payload?.sentAt ?? Date.now())
    });
  });

  socket.on("disconnect", async () => {
    if (socket.data.roomId) {
      await broadcastPresence(socket.data.roomId);
    }
  });
});

server.listen(PORT, () => {
  console.log(
    `[${INSTANCE_ID}] listening on :${PORT}, redis=${REDIS_URL}, backbone=${BACKBONE_MODE}`
  );
});

async function getRoomSnapshot(roomId) {
  const rawSnapshot = await pubClient.get(snapshotKey(roomId));

  if (!rawSnapshot) {
    return {
      roomId,
      version: 0,
      content: defaultDocument(roomId),
      instanceId: INSTANCE_ID,
      serverReceivedAt: Date.now()
    };
  }

  return JSON.parse(rawSnapshot);
}

async function broadcastPresence(roomId) {
  const sockets = await io.in(roomId).fetchSockets();
  const users = sockets.map((remoteSocket) => ({
    socketId: remoteSocket.id,
    uid: remoteSocket.data.uid,
    userName: remoteSocket.data.userName,
    instanceId: remoteSocket.data.instanceId ?? "remote"
  }));

  io.to(roomId).emit("presence:changed", {
    roomId,
    count: users.length,
    users,
    instanceId: INSTANCE_ID,
    sentAt: Date.now()
  });
}

function snapshotKey(roomId) {
  return `room:${roomId}:snapshot`;
}

function versionKey(roomId) {
  return `room:${roomId}:version`;
}

function sanitizeId(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-")
    .slice(0, 64) || "demo-room";
}

function sanitizeName(value) {
  return String(value).trim().slice(0, 32) || "Guest";
}

function defaultDocument(roomId) {
  return [
    `Room: ${roomId}`,
    "",
    "Type here. Open several tabs or run the load test.",
    "Every edit is emitted by one Node.js instance and fanned out through Redis Pub/Sub to the others."
  ].join("\n");
}
