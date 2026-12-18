// Message handling (legacy WhatsApp layer — Phase 3 mein Instagram DM webhook se replace hoga).
// Personal chats filter karta hai, rate lagata hai, typing dikhata hai.

const config = require("../config");
const { getAIReply } = require("./ai");
const { addMessage, getHistory } = require("./memory");
const { getWelcomeMessage } = require("./templates");
const { log, customerLog, replyLog, humanDelay, errorLog } = require("./utils");

// Track karein kis customer ne welcome message paa liya hai
const welcomedCustomers = new Set();

// Rate limiter data: { senderId: { count, windowStart } }
const rateLimitData = {};

// Har customer ke liye 1 minute mein max 8 messages check karta hai
function isRateLimited(senderId) {
  const now = Date.now();
  const data = rateLimitData[senderId];

  if (!data || now - data.windowStart > config.RATE_LIMIT_WINDOW_MS) {
    rateLimitData[senderId] = { count: 1, windowStart: now };
    return false;
  }

  if (data.count >= config.RATE_LIMIT_MAX) {
    return true;
  }

  data.count++;
  return false;
}

// Message media (image/voice/sticker) hai toh true return karega
function isMediaMessage(msg) {
  return (
    msg.type === "image" ||
    msg.type === "video" ||
    msg.type === "audio" ||
    msg.type === "sticker" ||
    msg.type === "document"
  );
}

function hasBeenWelcomed(senderId) {
  return welcomedCustomers.has(senderId);
}

function markWelcomed(senderId) {
  welcomedCustomers.add(senderId);
}

// Main handler jo har message par call hoga
async function handleMessage(client, msg) {
  try {
    // Status/broadcast ignore karein
    if (msg.from === "status@broadcast") {
      return;
    }

    const chat = await msg.getChat();

    // Sirf personal chats, groups ignore karein
    if (chat.isGroup) {
      return;
    }

    const senderId = msg.from;
    customerLog(senderId, msg.body || "[media]");

    // Rate limit check
    if (isRateLimited(senderId)) {
      log(`Rate limit exceed: ${senderId}`, "yellow");
      await msg.reply("Aap bahut jaldi messages bhej rahe hain. Thodi der baad try karein 🙏");
      return;
    }

    // Agar media aaya hai toh politely bolo sirf text samajh sakte hain
    if (isMediaMessage(msg)) {
      await humanDelay();
      await client.sendStateTyping(senderId);
      await humanDelay();
      await msg.reply("Namaste! Abhi main sirf text messages samajh sakta hoon. Kripya apna sawal likhein 🙏");
      replyLog(senderId, "[media reply]");
      return;
    }

    const userMessage = (msg.body || "").trim();

    // Empty message ho toh ignore
    if (!userMessage) {
      return;
    }

    // History mein user ka message save karein
    addMessage(senderId, "user", userMessage);

    // Agar pehla message hai toh welcome bhejo
    if (!hasBeenWelcomed(senderId)) {
      markWelcomed(senderId);
      await humanDelay();
      await client.sendStateTyping(senderId);
      await humanDelay();
      const welcome = getWelcomeMessage();
      await msg.reply(welcome);
      addMessage(senderId, "model", welcome);
      replyLog(senderId, "[welcome]");
      return;
    }

    // Normal message: typing dikhao, random delay, phir Gemini se jawab
    await humanDelay();
    await client.sendStateTyping(senderId);
    await humanDelay();

    const aiReply = await getAIReply(senderId, userMessage, getHistory);

    if (aiReply) {
      await msg.reply(aiReply);
      addMessage(senderId, "model", aiReply);
    } else {
      // Gemini error/limit aaya toh polite message, bot crash nahi hoga
      await msg.reply("Thodi der baad try karein 🙏");
    }
  } catch (err) {
    errorLog("Handler error: " + (err.message || err));
    // Bot crash na ho, isliye yahan kuch nahi bhejte
  }
}

module.exports = { handleMessage };
