const uid = getStableUid();
const socket = io({
  transports: ["websocket"],
  query: { uid }
});

const editor = document.querySelector("#editor");
const form = document.querySelector("#room-form");
const roomInput = document.querySelector("#room-input");
const nameInput = document.querySelector("#name-input");
const instanceEl = document.querySelector("#instance");
const presenceEl = document.querySelector("#presence");
const versionEl = document.querySelector("#version");
const latencyEl = document.querySelector("#latency");
const usersEl = document.querySelector("#users");
const eventsEl = document.querySelector("#events");

let activeRoom = location.hash.slice(1) || "demo-room";
let localVersion = 0;
let applyingRemoteUpdate = false;
let pendingTimer = null;

roomInput.value = activeRoom;
nameInput.value = localStorage.getItem("collab:name") || nameInput.value;

socket.on("session:ready", (session) => {
  instanceEl.textContent = `${session.instanceId} (${session.backboneMode}, ${session.transport})`;
  joinRoom();
});

socket.on("document:snapshot", (snapshot) => {
  applyingRemoteUpdate = true;
  editor.value = snapshot.content;
  localVersion = snapshot.version;
  versionEl.textContent = String(localVersion);
  applyingRemoteUpdate = false;
  logEvent(`snapshot v${snapshot.version} from ${snapshot.instanceId}`);
});

socket.on("document:updated", (update) => {
  const latency = Date.now() - update.sentAt;
  latencyEl.textContent = `${latency} ms`;
  versionEl.textContent = String(update.version);

  if (update.clientId !== socket.id && update.version >= localVersion) {
    applyingRemoteUpdate = true;
    editor.value = update.content;
    applyingRemoteUpdate = false;
  }

  localVersion = Math.max(localVersion, update.version);
  logEvent(`v${update.version} by ${update.userName} via ${update.instanceId}`);
});

socket.on("presence:changed", (presence) => {
  presenceEl.textContent = String(presence.count);
  usersEl.replaceChildren(
    ...presence.users.map((user) => {
      const item = document.createElement("li");
      item.textContent = `${user.userName} · ${user.instanceId || "remote"}`;
      return item;
    })
  );
});

socket.on("cursor:moved", (cursor) => {
  logEvent(`cursor from ${cursor.userName} via ${cursor.instanceId}`);
});

socket.on("disconnect", () => {
  instanceEl.textContent = "disconnected";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  activeRoom = roomInput.value.trim() || "demo-room";
  localStorage.setItem("collab:name", nameInput.value.trim() || "Guest");
  history.replaceState(null, "", `#${activeRoom}`);
  joinRoom();
});

editor.addEventListener("input", () => {
  if (applyingRemoteUpdate) {
    return;
  }

  clearTimeout(pendingTimer);
  pendingTimer = setTimeout(() => {
    socket.emit("document:update", {
      content: editor.value,
      sentAt: Date.now()
    });
  }, 35);
});

editor.addEventListener("keyup", emitCursor);
editor.addEventListener("click", emitCursor);

function joinRoom() {
  socket.emit(
    "room:join",
    {
      roomId: activeRoom,
      userName: nameInput.value.trim() || "Guest"
    },
    (response) => {
      if (!response?.ok) {
        logEvent("join failed");
      }
    }
  );
}

function emitCursor() {
  socket.emit("cursor:move", {
    selectionStart: editor.selectionStart,
    selectionEnd: editor.selectionEnd,
    sentAt: Date.now()
  });
}

function logEvent(message) {
  const item = document.createElement("li");
  item.textContent = `${new Date().toLocaleTimeString()} · ${message}`;
  eventsEl.prepend(item);

  while (eventsEl.children.length > 12) {
    eventsEl.lastElementChild.remove();
  }
}

function getStableUid() {
  const key = "collab:uid";
  const current = sessionStorage.getItem(key);

  if (current) {
    return current;
  }

  const next = crypto.randomUUID();
  sessionStorage.setItem(key, next);
  return next;
}
