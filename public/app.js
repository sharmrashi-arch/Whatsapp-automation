// AI Creator r_565222 - Instagram Admin Dashboard

const API = {
  session: null,

  async request(path, options = {}) {
    const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
    if (this.session) headers["X-Session"] = this.session;

    const res = await fetch(path, { ...options, headers });
    if (res.status === 401) {
      this.session = null;
      localStorage.removeItem("session");
      window.location.href = "/";
      throw new Error("Unauthorized");
    }
    return res.json();
  },

  get(path) {
    return this.request(path);
  },

  post(path, body) {
    return this.request(path, { method: "POST", body: JSON.stringify(body) });
  },

  patch(path, body) {
    return this.request(path, { method: "PATCH", body: JSON.stringify(body) });
  },
};

// ========== LOGIN PAGE ==========
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  // Already logged in? → dashboard
  const saved = localStorage.getItem("session");
  if (saved) {
    API.session = saved;
    API.get("/api/me")
      .then(() => (window.location.href = "/dashboard.html"))
      .catch(() => localStorage.removeItem("session"));
  }

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("loginBtn");
    const err = document.getElementById("loginError");
    const password = document.getElementById("password").value;

    btn.disabled = true;
    btn.textContent = "Login ho raha hai...";
    err.hidden = true;

    try {
      const data = await API.post("/api/login", { password });
      if (data.ok) {
        API.session = data.token;
        localStorage.setItem("session", data.token);
        window.location.href = "/dashboard.html";
      } else {
        err.hidden = false;
      }
    } catch (ex) {
      err.hidden = false;
    } finally {
      btn.disabled = false;
      btn.textContent = "Login karein";
    }
  });
}

// ========== DASHBOARD ==========
const dashboard = document.getElementById("layout") || document.querySelector(".layout");
if (dashboard) {
  initDashboard();
}

async function initDashboard() {
  const saved = localStorage.getItem("session");
  if (!saved) {
    window.location.href = "/";
    return;
  }
  API.session = saved;

  try {
    await API.get("/api/me");
  } catch {
    return; // redirect handled by API
  }

  // Nav
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      switchView(item.dataset.view);
    });
  });

  document.querySelectorAll("[data-goto]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      switchView(el.dataset.goto);
    });
  });

  document.getElementById("logoutBtn").addEventListener("click", async () => {
    await API.post("/api/logout", {});
    localStorage.removeItem("session");
    window.location.href = "/";
  });

  // Load data
  await Promise.all([loadStats(), loadComments(), loadCustomers(), loadOrders()]);

  // Orders interactions
  document.getElementById("orderSearch").addEventListener("input", renderOrders);
  document.getElementById("statusFilter").addEventListener("change", renderOrders);
  document.getElementById("exportCsvBtn").addEventListener("click", exportCsv);
}

function switchView(view) {
  document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
  document.querySelector(`.nav-item[data-view="${view}"]`)?.classList.add("active");

  document.querySelectorAll(".view").forEach((v) => v.classList.add("hidden"));
  document.getElementById(`view-${view}`)?.classList.remove("hidden");

  const titles = { overview: "Overview", chats: "Direct Messages", orders: "Orders", settings: "Settings" };
  document.getElementById("viewTitle").textContent = titles[view] || view;
}

// ========== STATS ==========
async function loadStats() {
  const s = await API.get("/api/stats");
  document.getElementById("statMessages").textContent = s.totalMessages.toLocaleString("en-IN");
  document.getElementById("statOrders").textContent = s.newOrders;
  document.getElementById("statPending").textContent = s.pendingOrders;
  document.getElementById("statCustomers").textContent = s.activeCustomers;
}

async function loadComments() {
  const comments = await API.get("/api/comments");
  const ul = document.getElementById("commentsList");
  const count = document.getElementById("commentsCount");
  if (count) count.textContent = comments.length + " total";

  const statusIcon = { pending: "⏳", replied: "💬", dm_sent: "📩" };
  const statusLabel = { pending: "Pending", replied: "Replied", dm_sent: "DM Sent" };

  ul.innerHTML = comments
    .slice(0, 6)
    .map(
      (c) => `
    <li>
      <div class="avatar-xs" style="background:${c.color}">${c.avatar}</div>
      <div class="comment-info">
        <div class="comment-top">
          <strong>@${c.user}</strong>
          <span class="comment-status ${c.status}">${statusIcon[c.status] || ""} ${statusLabel[c.status] || c.status}</span>
        </div>
        <div class="comment-text">${escapeHtml(c.text)}</div>
        <div class="comment-meta">${escapeHtml(c.post)} · ${c.time}</div>
      </div>
    </li>`
    )
    .join("");
}

// ========== CHATS ==========
let customers = [];
let orders = [];
let activeChatId = null;

async function loadCustomers() {
  customers = await API.get("/api/customers");
  const list = document.getElementById("chatList");
  list.innerHTML = customers
    .map(
      (c) => `
    <div class="chat-list-item" data-id="${c.id}">
      <div class="avatar" style="background:${c.color}">${c.avatar}</div>
      <div class="chat-list-info">
        <div class="chat-list-top">
          <span class="chat-list-name">${c.name}</span>
          <span class="chat-list-time">${c.lastTime}</span>
        </div>
        <div class="chat-list-preview">${escapeHtml(c.lastMessage)}</div>
        ${c.unread ? `<span class="unread-badge">${c.unread}</span>` : ""}
      </div>
    </div>`
    )
    .join("");

  list.querySelectorAll(".chat-list-item").forEach((el) => {
    el.addEventListener("click", () => openChat(el.dataset.id));
  });
}

async function openChat(id) {
  activeChatId = id;
  document.querySelectorAll(".chat-list-item").forEach((el) => {
    el.classList.toggle("active", el.dataset.id === id);
  });

  const customer = customers.find((c) => c.id === id);
  const messages = await API.get(`/api/chats/${id}`);

  const win = document.getElementById("chatWindow");
  win.innerHTML = `
    <div class="chat-header">
      <div class="avatar" style="background:${customer.color}">${customer.avatar}</div>
      <div>
        <div class="chat-header-name">${customer.name}</div>
        <div class="chat-header-phone">${customer.phone}</div>
      </div>
    </div>
    <div class="chat-messages" id="chatMessages">
      ${messages
        .map(
          (m) => `
        <div class="msg ${m.from} ${m.isMedia ? "media" : ""}">
          ${escapeHtml(m.text)}
          <span class="msg-time">${m.time}</span>
        </div>`
        )
        .join("")}
    </div>`;

  const msgs = document.getElementById("chatMessages");
  msgs.scrollTop = msgs.scrollHeight;
}

// ========== ORDERS ==========
async function loadOrders() {
  orders = await API.get("/api/orders");
  renderOrders();
  renderRecentOrders();

  const pending = orders.filter((o) => o.status === "pending").length;
  const badge = document.getElementById("orderBadge");
  if (badge) badge.textContent = pending;
}

function getFilteredOrders() {
  const q = (document.getElementById("orderSearch")?.value || "").toLowerCase();
  const status = document.getElementById("statusFilter")?.value || "all";

  return orders.filter((o) => {
    const matchQ =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.customer.toLowerCase().includes(q) ||
      o.items.some((i) => i.name.toLowerCase().includes(q));
    const matchS = status === "all" || o.status === status;
    return matchQ && matchS;
  });
}

function renderOrders() {
  const tbody = document.querySelector("#ordersTable tbody");
  const filtered = getFilteredOrders();

  tbody.innerHTML = filtered
    .map((o) => {
      const itemsText = o.items.map((i) => `${i.qty}x ${i.name}`).join(", ");
      return `
      <tr>
        <td><span class="order-id">${o.id}</span></td>
        <td>
          <strong>${o.customer}</strong><br/>
          <small style="color:var(--text-muted)">${o.phone}</small>
        </td>
        <td class="items-cell">${itemsText}</td>
        <td class="total-cell">₹${o.total.toLocaleString("en-IN")}</td>
        <td>${o.payment}</td>
        <td>${formatDate(o.date)}</td>
        <td>
          <select class="status-select ${o.status}" data-id="${o.id}">
            <option value="pending" ${o.status === "pending" ? "selected" : ""}>⏳ Pending</option>
            <option value="packed" ${o.status === "packed" ? "selected" : ""}>📦 Packed</option>
            <option value="delivered" ${o.status === "delivered" ? "selected" : ""}>✅ Delivered</option>
          </select>
        </td>
      </tr>`;
    })
    .join("");

  tbody.querySelectorAll(".status-select").forEach((sel) => {
    sel.addEventListener("change", async () => {
      const id = sel.dataset.id;
      const status = sel.value;
      await API.patch(`/api/orders/${id}`, { status });

      const order = orders.find((o) => o.id === id);
      if (order) order.status = status;

      sel.className = `status-select ${status}`;
      renderRecentOrders();
      updatePendingBadge();
    });
  });
}

function renderRecentOrders() {
  const tbody = document.querySelector("#recentOrdersTable tbody");
  const recent = orders.slice(0, 5);
  tbody.innerHTML = recent
    .map(
      (o) => `
    <tr>
      <td><span class="order-id">${o.id}</span></td>
      <td>${o.customer}</td>
      <td class="total-cell">₹${o.total.toLocaleString("en-IN")}</td>
      <td><span class="status-select ${o.status}" style="pointer-events:none;display:inline-block">${statusLabel(o.status)}</span></td>
    </tr>`
    )
    .join("");
}

function updatePendingBadge() {
  const pending = orders.filter((o) => o.status === "pending").length;
  const badge = document.getElementById("orderBadge");
  if (badge) badge.textContent = pending;
}

function statusLabel(s) {
  return { pending: "⏳ Pending", packed: "📦 Packed", delivered: "✅ Delivered" }[s] || s;
}

function exportCsv() {
  const rows = getFilteredOrders();
  const header = ["Order ID", "Customer", "Phone", "Items", "Total", "Payment", "Date", "Status", "Address"];
  const lines = [header.join(",")];

  rows.forEach((o) => {
    const items = o.items.map((i) => `${i.qty}x ${i.name}`).join(" + ");
    const cells = [
      o.id,
      o.customer,
      o.phone,
      `"${items}"`,
      o.total,
      o.payment,
      o.date,
      o.status,
      `"${o.address}"`,
    ];
    lines.push(cells.join(","));
  });

  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `orders-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ========== HELPERS ==========
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br/>");
}

function formatDate(d) {
  const dt = new Date(d + "T00:00:00");
  return dt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
