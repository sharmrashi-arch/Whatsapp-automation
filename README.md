# Instagram Automation — AI Creator Dashboard

`r_565222` (AI Creator) ke liye Instagram automation project. **DM auto-reply, comments auto-reply, daily AI+Tech news auto-post** — sab official Meta API se. Ek web dashboard saari chats, comments aur orders dikhata hai.

## Features (Roadmap)

| Phase | Feature | Status |
|-------|---------|--------|
| 1 | Admin Dashboard — DMs, Comments, Orders, AI News panel | ✅ Done |
| 2 | Meta App setup (official Instagram Login flow) | ⏳ Next |
| 3 | DM auto-reply (Groq AI — Hinglish + English) | ⏳ |
| 4 | Comments auto-reply + keyword → DM | ⏳ |
| 5 | Daily AI+Tech news → Email approval → Feed + Story auto-post | ⏳ |
| 6 | Voice replies (ElevenLabs) + product images | ⏳ |

### Phase 5 ka flow (news automation):
```
GitHub Actions (8:30 AM cron)
  → 8 official RSS feeds se news (source link ke saath)
  → Groq AI: headline + 1-2 line summary (EN+HI) + practical topic
  → Image banao → Cloudinary (public URL)
  → Email: news + topic + [APPROVE] [EDIT] [SKIP] + broadcast copy msg
      ↓ (tum click karo)
Cloudflare Worker /approve/:token
  → Confirmation page (seedha post nahi)
  → Confirm → Instagram Feed post + Story (Graph API)
  → Confirmation email
```

## Folder Structure

```
instagram-automation/
├── index.js              # Legacy WhatsApp bot (Phase 3 mein Instagram se replace hoga)
├── server.js             # Express dashboard server (port 3000)
├── config.js             # Instagram username, creator details, products, news settings
├── .env                  # Keys yahan (git mein nahi)
├── .env.example          # Template — keys tum khud bharogi
├── data/
│   └── mock.js           # Dummy DMs, comments, orders (Phase 1 preview)
├── public/
│   ├── index.html        # Login page
│   ├── dashboard.html    # Admin panel (Overview, DMs, Orders, Settings)
│   ├── app.js            # Frontend logic
│   └── style.css         # Instagram-accent admin theme
└── src/
    ├── ai.js             # Groq/Gemini AI integration (legacy WhatsApp layer)
    ├── handler.js        # Message handling (legacy)
    ├── memory.js         # Chat history (last 10 messages)
    ├── templates.js      # Welcome message
    └── utils.js          # Colored logs, human delay
```

## Setup

### 1. Install
```powershell
npm install
```

### 2. Keys
`.env.example` copy karke `.env` banao aur apni keys bharo:
```
GROQ_API_KEY=...
DASHBOARD_PASSWORD=...
```

### 3. Dashboard start
```powershell
npm start
```
Browser: `http://localhost:3000` → login: `admin123` (ya `.env` ka `DASHBOARD_PASSWORD`)

### 4. Config
`config.js` mein:
- `INSTAGRAM.username` — abhi `r_565222` (easily changeable)
- `SHOP` — creator details, products, prices
- News settings (Phase 5 mein)

## Tech Stack

| Layer | Tool |
|-------|------|
| Dashboard | Express + vanilla JS |
| AI replies | Groq API (Llama) |
| News sources | 8 official RSS feeds (tested) |
| Scheduling | GitHub Actions (free cron) |
| Approve endpoint | Cloudflare Worker (free) |
| Image hosting | Cloudinary (free tier) |
| Email | Gmail SMTP (free) |
| Instagram | Official Graph API (Standard Access — App Review nahi chahiye) |
| Voice (Phase 6) | ElevenLabs |

## Secrets Policy

- **Code mein kabhi keys nahi** — sirf `.env` (local) ya GitHub/Cloudflare Secrets
- `.env` git mein nahi jaata (`.gitignore`)
- Instagram access token Cloudflare Secrets mein, monthly refresh (Phase 5)

## Notes

- **App Review nahi chahiye** — sirf apna account (`r_565222`) serve kar rahe ho → Standard Access enough
- **Story link sticker** API se nahi lagta — story auto-post hogi, sticker tum manually lagoge (2 sec)
- **Broadcast Channel** par auto-post API nahi hai — email se copy → paste (10 sec)
- Live sessions: Mon/Wed/Fri 9 PM (config mein changeable)
- Group topics: practical, honest — koi exaggerated income claims nahi

## License

Free to use.
