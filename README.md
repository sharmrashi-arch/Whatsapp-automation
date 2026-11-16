# WhatsApp AI Auto-Reply Bot (Hinglish)

Kashu Fashion Pundri ke liye ek professional WhatsApp AI bot jo **whatsapp-web.js** aur **Google Gemini API** se chalta hai. Sab kuch free tools se bana hai.

## Folder Structure

```
whatsapp-ai-bot/
├── index.js              # Bot start kare
├── config.js             # Shop ka naam, tagline, products, prices, timing, address, owner contact, payment details
├── .env                  # GEMINI_API_KEY yahan daalo
├── .gitignore            # .env, .wwebjs_auth, node_modules ignore kare
├── package.json
├── README.md
└── src/
    ├── ai.js             # Gemini AI integration + system prompt + image support + fallback
    ├── handler.js        # Message handling, rate limit, typing, welcome, human handoff
    ├── memory.js         # Pichli 10 baaton ka history
    ├── templates.js      # Welcome message template
    └── utils.js          # Colored logs, random delay helper
```

## Features

1. Terminal mein QR code (`qrcode-terminal`), `LocalAuth` se login save hota hai.
2. Sirf personal chats mein reply deta hai. Groups, status aur broadcast ignore karta hai.
3. Pehle message par sundar welcome message (bold heading, emojis, chhota menu).
4. Har message ka jawab Gemini AI se. Customer ki pichli 10 baatein yaad rakhta hai.
5. System prompt `config.js` se banta hai. Hinglish, chhota (2-4 line), friendly jawab. WhatsApp formatting (*bold*, emojis). Pata na ho toh "Main owner se confirm karke batata hoon". Owner ka contact deta hai agar zaroorat ho.
6. Human feel: "typing..." dikhta hai (`chat.sendStateTyping`) aur 2-4 second random delay.
7. **Image support** - Customer photo bheje (product photo, screenshot), bot samjh payega (Gemini Vision).
8. **Multi-language** - Hindi, English, Hinglish mein automatically detect karke usi language mein reply dega.
9. **Payment info** - UPI, QR code, COD ke baare mein details provide karega.
10. **Catalog search** - Product category aur price filter search karega.
11. **Human handoff** - "Owner se baat karo" likhne par automatically human mode mein jaata hai.
12. **Time-based greeting** - Subah, dopahar, shaam, raat ke hisaab se welcome message change hota hai.
13. **Analytics** - Kaun puchta hai, kaunsa product zyada puchha, kaunsa time pe zyada messages aate hain.
14. **Fallback logic** - Gemini fail ho ya rate limit ho, bot crash nahi hota.
15. Rate limit: har customer par 1 minute mein max 8 messages.
16. Gemini error/limit par "Thodi der baad try karein 🙏", bot crash nahi hota.
17. Console mein rangeen logs (kisne message kiya, kya reply gaya).
18. Model ka naam variable mein (config.js se badla ja sakta hai).
19. Har file mein Hinglish comments, beginner-friendly aur modular code.
20. Sample data: Kashu Fashion Pundri (clothing shop, Pundri, Kaithal).

## Setup (Step-by-Step)

### Step 1: Folder mein jayein
Terminal kholein aur is folder mein aayein:

```powershell
cd C:\Users\pc\Downloads\Whatsapp-automation
```

### Step 2: Packages install karein
```powershell
npm install
```

### Step 3: Gemini API key daalein
Google AI Studio se free Gemini API key lein (https://aistudio.google.com/app/apikey).

`.env` file kholein aur apni key daalein:
```
GEMINI_API_KEY=apni_api_key_yahan_daalo
```

### Step 4: Shop ki details change karein (optional)
`config.js` file kholein aur apni shop ka naam, address, products aur prices daalein.

### Step 5: Bot start karein
```powershell
npm start
```

Pehli baar start karne par terminal mein ek QR code aayega. Apne WhatsApp app mein **Linked Devices** par jayen aur QR scan karein. Login save ho jayega (`.wwebjs_auth` folder mein).

### Step 6: Test karein
Apne WhatsApp se bot ke number par message karein. Welcome message aayega, phir AI se jawab aayenge.

## Console Logs

- 🟢 Green: Customer ka message aaya
- 🔵 Blue: Bot ka reply gaya
- 🟣 Magenta: QR code scan karne ka message
- 🟡 Yellow: Rate limit exceed
- 🔴 Red: Error

## Environment Variables

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Google Gemini API key (free se AI Studio se lein) |

## Notes

- `.wwebjs_auth` folder mein session save hota hai, baar-baar QR scan nahi karna padega.
- `node_modules` aur `.env` git mein nahi jayenge (`.gitignore` mein hai).
- Group messages auto-ignore ho jayenge, sirf personal chat par bot reply dega.

## License

Free to use.