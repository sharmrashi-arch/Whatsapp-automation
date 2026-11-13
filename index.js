// Bot yahan se start hota hai.

require("dotenv").config();

const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const config = require("./config");
const { handleMessage } = require("./src/handler");
const { log, errorLog } = require("./src/utils");

// Client banayein, LocalAuth se login save rahega (baar-baar QR nahi scan karna padega)
const client = new Client({
  authStrategy: new LocalAuth({ dataPath: ".wwebjs_auth" }),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
});

// QR code terminal mein dikhayega
client.on("qr", (qr) => {
  log("QR code scan karein apne WhatsApp se 📱", "magenta");
  qrcode.generate(qr, { small: true });
});

// Client ready ho gaya
client.on("ready", () => {
  log(`${config.BOT_NAME} ready hai! WhatsApp se connect ho gaya. ✅`, "green");
});

// Har message par handler call karein
client.on("message", async (msg) => {
  await handleMessage(client, msg);
});

// Auth failure
client.on("auth_failure", (msg) => {
  errorLog("Auth failure: " + msg);
});

// Disconnect hua
client.on("disconnected", (reason) => {
  errorLog("Disconnected: " + reason);
});

// Bot start karein
client.initialize().catch((err) => {
  errorLog("Bot start hone mein error: " + (err.message || err));
});
