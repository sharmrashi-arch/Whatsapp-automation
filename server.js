// Phase 0 - Admin Dashboard Server (bina WhatsApp/keys ke)
// npm start karo aur browser mein http://localhost:3000 kholein

const express = require("express");
const crypto = require("crypto");
const path = require("path");
const mock = require("./data/mock");

const app = express();
const PORT = process.env.PORT || 3000;
const DASHBOARD_PASSWORD = process.env.DASHBOARD_PASSWORD || "admin123";

// In-memory sessions: token -> expiry
const sessions = new Map();
const SESSION_TTL = 24 * 60 * 60 * 1000; // 24 ghante

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Auth middleware
function requireAuth(req, res, next) {
  const token = req.headers["x-session"] || parseCookie(req, "session");
  if (!token || !sessions.has(token)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const expiry = sessions.get(token);
  if (Date.now() > expiry) {
    sessions.delete(token);
    return res.status(401).json({ error: "Session expired" });
  }
  next();
}

function parseCookie(req, name) {
  const header = req.headers.cookie;
  if (!header) return null;
  const match = header.match(new RegExp("(?:^|;\\s*)" + name + "=([^;]+)"));
  return match ? match[1] : null;
}

// Cleanup expired sessions har 10 min
setInterval(() => {
  const now = Date.now();
  for (const [token, expiry] of sessions) {
    if (now > expiry) sessions.delete(token);
  }
}, 10 * 60 * 1000);

// ---- Auth routes ----

app.post("/api/login", (req, res) => {
  const { password } = req.body || {};
  if (password !== DASHBOARD_PASSWORD) {
    return res.status(401).json({ error: "Galat password" });
  }
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, Date.now() + SESSION_TTL);
  res.setHeader(
    "Set-Cookie",
    `session=${token}; HttpOnly; Path=/; Max-Age=${SESSION_TTL / 1000}; SameSite=Strict`
  );
  res.json({ ok: true, token });
});

app.post("/api/logout", (req, res) => {
  const token = req.headers["x-session"] || parseCookie(req, "session");
  if (token) sessions.delete(token);
  res.setHeader("Set-Cookie", "session=; HttpOnly; Path=/; Max-Age=0");
  res.json({ ok: true });
});

app.get("/api/me", requireAuth, (req, res) => {
  res.json({ ok: true, user: "Owner" });
});

// ---- Dashboard data routes (mock abhi, baad mein real) ----

app.get("/api/stats", requireAuth, (req, res) => {
  res.json(mock.stats);
});

app.get("/api/customers", requireAuth, (req, res) => {
  res.json(
    mock.customers.map((c) => ({
      id: c.id,
      name: c.name,
      phone: c.phone,
      avatar: c.avatar,
      color: c.color,
      lastMessage: c.lastMessage,
      lastTime: c.lastTime,
      unread: c.unread,
      status: c.status,
    }))
  );
});

app.get("/api/chats/:id", requireAuth, (req, res) => {
  const chat = mock.chats[req.params.id];
  if (!chat) return res.status(404).json({ error: "Chat nahi mili" });
  res.json(chat);
});

app.get("/api/orders", requireAuth, (req, res) => {
  res.json(mock.orders);
});

app.patch("/api/orders/:id", requireAuth, (req, res) => {
  const { status } = req.body || {};
  const allowed = ["pending", "packed", "delivered"];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }
  const order = mock.orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: "Order nahi mila" });
  order.status = status;
  res.json(order);
});

app.get("/api/activity", requireAuth, (req, res) => {
  res.json(mock.recentActivity);
});

app.get("/api/comments", requireAuth, (req, res) => {
  res.json(mock.comments || []);
});

app.patch("/api/comments/:id", requireAuth, (req, res) => {
  const { status } = req.body || {};
  const allowed = ["pending", "replied", "dm_sent"];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: "Invalid status" });
  }
  const comment = (mock.comments || []).find((c) => c.id === req.params.id);
  if (!comment) return res.status(404).json({ error: "Comment nahi mila" });
  comment.status = status;
  res.json(comment);
});

// SPA fallback - koi bhi page route ho toh dashboard bhejo
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`\n  ✅ Dashboard ready:  http://localhost:${PORT}`);
  console.log(`  🔑 Password:         ${DASHBOARD_PASSWORD}`);
  console.log(`  📌 Browser mein kholein aur login karein\n`);
});
