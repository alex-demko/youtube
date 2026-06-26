import { io } from "socket.io-client";

const URL = process.env.URL ?? "http://localhost:8080";
const CLIENTS = Number(process.env.CLIENTS ?? 200);
const ROOMS = Number(process.env.ROOMS ?? 10);
const ROOM_ID = process.env.ROOM_ID;
const ROOM_PREFIX = process.env.ROOM_PREFIX ?? "load-room";
const MESSAGES_PER_CLIENT = Number(process.env.MESSAGES_PER_CLIENT ?? 10);
const INTERVAL_MS = Number(process.env.INTERVAL_MS ?? 20);
const CONNECT_TIMEOUT_MS = Number(process.env.CONNECT_TIMEOUT_MS ?? 15_000);
const RECEIVE_TIMEOUT_MS = Number(process.env.RECEIVE_TIMEOUT_MS ?? 30_000);

const latencies = [];
const joinedIndexes = new Set();
const startedAt = Date.now();
let connected = 0;
let joined = 0;
let emitted = 0;
let received = 0;
let failed = 0;
let joinFailed = 0;

const joinedByRoom = new Map();

const sockets = Array.from({ length: CLIENTS }, (_, index) => {
  const uid = `load-${process.pid}-${index}`;
  const roomId = roomIdFor(index);
  const socket = io(URL, {
    transports: ["websocket"],
    timeout: CONNECT_TIMEOUT_MS,
    reconnection: false,
    query: { uid }
  });

  socket.on("connect", () => {
    connected += 1;
    socket.emit(
      "room:join",
      {
        roomId,
        userName: `load-${index}`
      },
      (response) => {
        if (response?.ok) {
          joined += 1;
          joinedIndexes.add(index);
          joinedByRoom.set(roomId, (joinedByRoom.get(roomId) ?? 0) + 1);
        } else {
          joinFailed += 1;
        }
      }
    );
  });

  socket.on("document:updated", (event) => {
    received += 1;

    if (event.sentAt) {
      latencies.push(Date.now() - event.sentAt);
    }
  });

  socket.on("connect_error", () => {
    failed += 1;
  });

  return { socket, index, roomId };
});

await waitUntil(() => connected + failed === CLIENTS, CONNECT_TIMEOUT_MS + 1_000);
await waitUntil(() => joined + joinFailed + failed === CLIENTS, CONNECT_TIMEOUT_MS + 1_000);

if (joined === 0) {
  console.error(`No clients connected to ${URL}`);
  process.exitCode = 1;
  closeSockets();
} else {
  console.log(`Connected ${connected}/${CLIENTS} clients to ${URL}`);
  console.log(`Joined ${joined}/${connected} connected clients into ${effectiveRooms()} rooms`);
  await runPublishLoop();
  const target = expectedReceived();
  console.log(`Published ${emitted} updates; waiting for ${target} fanout deliveries`);
  await waitUntil(() => received >= target, RECEIVE_TIMEOUT_MS);
  printStats();
  closeSockets();
}

async function runPublishLoop() {
  for (let messageIndex = 0; messageIndex < MESSAGES_PER_CLIENT; messageIndex += 1) {
    for (const { socket, index, roomId } of sockets) {
      if (!socket.connected || !joinedIndexes.has(index)) {
        continue;
      }

      emitted += 1;
      socket.emit("document:update", {
        content: `room=${roomId}\nclient=${index}\nmessage=${messageIndex}\ntime=${new Date().toISOString()}`,
        sentAt: Date.now()
      });
    }

    await sleep(INTERVAL_MS);
  }
}

function printStats() {
  latencies.sort((a, b) => a - b);
  const expected = expectedReceived();

  console.table({
    url: URL,
    clients: CLIENTS,
    connected,
    joined,
    failed,
    joinFailed,
    rooms: effectiveRooms(),
    emitted,
    received,
    expectedReceived: expected,
    missing: Math.max(expected - received, 0),
    deliveryPercent: percent(received, expected),
    p50_ms: percentile(50),
    p95_ms: percentile(95),
    p99_ms: percentile(99),
    duration_ms: Date.now() - startedAt
  });
}

function expectedReceived() {
  let total = 0;

  for (let index = 0; index < CLIENTS; index += 1) {
    const roomId = roomIdFor(index);
    const roomSize = joinedByRoom.get(roomId) ?? 0;

    if (joinedIndexes.has(index)) {
      total += roomSize * MESSAGES_PER_CLIENT;
    }
  }

  return total;
}

function roomIdFor(index) {
  return ROOM_ID ?? `${ROOM_PREFIX}-${index % ROOMS}`;
}

function effectiveRooms() {
  return ROOM_ID ? 1 : ROOMS;
}

function percent(value, total) {
  if (total === 0) {
    return null;
  }

  return Number(((value / total) * 100).toFixed(2));
}

function percentile(value) {
  if (latencies.length === 0) {
    return null;
  }

  const index = Math.min(
    latencies.length - 1,
    Math.ceil((value / 100) * latencies.length) - 1
  );
  return latencies[index];
}

function closeSockets() {
  for (const { socket } of sockets) {
    socket.close();
  }
}

async function waitUntil(predicate, timeoutMs) {
  const startedAt = Date.now();

  while (!predicate()) {
    if (Date.now() - startedAt > timeoutMs) {
      break;
    }

    await sleep(100);
  }
}

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
