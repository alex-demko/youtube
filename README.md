# Scaling Real-Time Collaborative Tools Using Redis Pub/Sub and Socket.IO

This branch contains a runnable demo for a YouTube deep dive about scaling a real-time collaborative editor from one Node.js Socket.IO process to several horizontally scaled processes.

The setup:

- `app1`, `app2`, `app3`: three independent Node.js Socket.IO servers
- `redis`: Redis Pub/Sub backbone used by `@socket.io/redis-adapter`
- `nginx`: reverse proxy with deterministic sticky routing by `uid`
- browser demo: collaborative text editor with cursors, room presence, and server identity
- load script: many Socket.IO clients publishing updates into shared rooms

## Why Redis Pub/Sub is here

Without Redis, each Socket.IO server only knows about sockets connected to that one process. If Alice is connected to `app1` and Bob is connected to `app2`, `io.to(room).emit(...)` on `app1` does not reach Bob.

The Redis adapter fixes the fanout layer:

```text
Browser A -> app1 -> local sockets
                 \-> Redis Pub/Sub -> app2/app3 -> their local sockets
```

Redis Pub/Sub is not durable storage. This demo stores the current document snapshot in Redis separately, and uses Pub/Sub for ultra-low-latency delivery.

## Run the scaled demo

```bash
docker compose up --build
```

Open:

```text
http://localhost:8080
```

Open the page in several browser windows, use the same room name, and edit the text. Each tab shows which Node.js instance handled its socket connection.

For a deterministic cross-node demo, open app instances directly:

```text
http://localhost:3001/#demo-room
http://localhost:3002/#demo-room
```

Those two pages are different Node.js processes. With Redis Pub/Sub enabled, edits sync across them. With Pub/Sub disabled, they do not.

On the site you can:

- open several tabs and join the same room
- type in the editor and see edits appear in the other tabs
- change the room name to isolate traffic
- watch which backend instance handled each tab
- watch presence, document version, latency, and recent events

## Run a local single-node server

Start Redis:

```bash
docker compose up redis
```

Install dependencies and run the server:

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Load test

With the Docker stack running:

```bash
npm run load
```

Useful knobs:

```bash
URL=http://localhost:8080 CLIENTS=400 ROOMS=20 MESSAGES_PER_CLIENT=25 npm run load
```

To make CLI traffic visible in the browser demo, run a smaller test against the same room:

```bash
npm run load:demo
```

The script simulates many browser clients without opening hundreds of browser tabs. It reports connection count, delivered events, and p50/p95/p99 delivery latency based on timestamps carried in the Socket.IO events.

For a heavier stress test:

```bash
npm run load:stress
```

## Pub/Sub vs local-only comparison

Run the broken multi-node version without the Socket.IO Redis adapter:

```bash
npm run stack:no-pubsub
```

Open these two URLs:

```text
http://localhost:3001/#demo-room
http://localhost:3002/#demo-room
```

Type in one page. The other page will not update, because `app1` and `app2` each have isolated in-memory Socket.IO rooms.

Now stop the stack and run the Redis Pub/Sub version:

```bash
npm run stack:pubsub
```

Open the same two URLs and type again. This time the document updates across both pages, because the Redis adapter forwards room broadcasts between Node.js instances.

What to expect:

- `connected` and `joined` should match `clients` for a healthy local run.
- `received` should be much larger than `emitted`, because every message is broadcast to every joined client in the same room.
- `received` should be close to `expectedReceived`. If it is lower, the server or local Docker setup did not flush all fanout events before `RECEIVE_TIMEOUT_MS`.
- If many clients fail to connect, check Nginx/Docker connection limits first. Each proxied WebSocket uses a client-side and upstream connection inside Nginx.

## Production checklist

- Use sticky sessions at the load balancer. This demo uses `hash $arg_uid consistent` in Nginx. In a real system, use a stable session cookie or your load balancer's native sticky-session feature.
- Prefer WebSocket transport for high-throughput collaboration paths. Polling is useful as a fallback, but it makes stickiness mandatory and adds HTTP overhead.
- Keep Redis private. The Socket.IO Redis adapter assumes Redis is trusted internal infrastructure.
- Do not put large payloads into Pub/Sub. Send compact patches, operations, or commands.
- Pub/Sub is at-most-once. If clients must recover missed updates after reconnecting, store state in Redis/Postgres and send snapshots or missed operations on join.
- For Redis Cluster and very high channel counts, consider Redis 7 sharded Pub/Sub with `createShardedAdapter`.
- For durable event history, use Redis Streams, Kafka, NATS JetStream, or another log-based system instead of Pub/Sub.

## Source references

- Socket.IO Redis adapter: https://socket.io/docs/v4/redis-adapter/
- Socket.IO multiple nodes: https://socket.io/docs/v4/using-multiple-nodes/
- Redis Pub/Sub semantics: https://redis.io/docs/latest/develop/pubsub/
