// Gemini AI se jawab latane ka kaam yahan hota hai.
// System prompt config.js ki details se banta hai.
// Image support, language detection, catalog search, payment info, fallback logic.

const { GoogleGenerativeAI } = require("@google/generative-ai");
const config = require("../config");
const { errorLog, replyLog } = require("./utils");

// Gemini client setup (API key .env se aati hai)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: config.MODEL_NAME });

// Vision model for image support
const visionModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// System prompt config.js ki details se banata hai
function buildSystemPrompt() {
  const productsList = config.products
    .map((p) => `- ${p.name}: ${p.price}`)
    .join("\n");

  return `Aap ${config.BOT_NAME} hain, jo ${config.SHOP.name} ke liye Instagram AI assistant hain.

Shop ki details:
- Naam: ${config.SHOP.name}
- Tagline: ${config.SHOP.tagline}
- Address: ${config.SHOP.address}
- Timing: ${config.SHOP.timing}
- Owner contact: ${config.SHOP.ownerContact}

Payment methods:
- UPI: ${config.PAYMENT.upi}
- QR code available
- COD: ${config.PAYMENT.cod}
- Note: ${config.PAYMENT.note}

Products aur prices:
${productsList}

Rules:
1. Pehle customer ke message ka language detect karein (Hindi, English, ya Hinglish). Usi language mein jawab dein.
2. Hinglish mein, chhota (2-4 line) friendly aur polite jawab dein.
3. Instagram caption/DM formatting use karein (line breaks, thode emojis), lekin zyada nahi.
4. Sirf config.js ki details ke basis par jawab dein. Agar pata na ho toh bolen "Main owner se confirm karke batata hoon", guess mat karein.
5. Agar customer owner se baat karna chahe ya naraz ho, toh owner ka contact dein: ${config.SHOP.ownerContact}.
6. Payment ke baare mein puchhe toh UPI, QR, COD ki details dein.
7. Sirf text queries ka jawab dein.
`;
}

// Product search by category or price filter
function searchProducts(query) {
  const q = query.toLowerCase();
  return config.products.filter((p) => {
    const nameMatch = p.name.toLowerCase().includes(q);
    const priceMatch = p.price.includes(q);
    return nameMatch || priceMatch;
  });
}

// Customer ke message ka jawab Gemini se latata hai
async function getAIReply(senderId, userMessage, getHistory, imageBase64 = null) {
  try {
    const history = getHistory(senderId);

    if (imageBase64) {
      // Image support - vision model use karo
      const chat = visionModel.startChat({
        history: history,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 200,
        },
        systemInstruction: buildSystemPrompt(),
      });

      const result = await chat.sendMessage([
        { text: userMessage || "Is image mein kya hai?" },
        {
          inlineData: {
            data: imageBase64,
            mimeType: "image/jpeg",
          },
        },
      ]);

      const reply = result.response.text();
      replyLog(senderId, reply);
      return reply;
    }

    // Normal text query
    const chat = model.startChat({
      history: history,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 200,
      },
      systemInstruction: buildSystemPrompt(),
    });

    const result = await chat.sendMessage(userMessage);
    const reply = result.response.text();

    replyLog(senderId, reply);
    return reply;
  } catch (err) {
    errorLog("Gemini error: " + (err.message || err));
    return null; // caller yeh dekh lega ki kya bhejna hai
  }
}

// Fallback logic - Gemini fail ho ya rate limit ho
function getFallbackReply(userMessage) {
  const msg = userMessage.toLowerCase();

  if (msg.includes("owner") || msg.includes("baat karo") || msg.includes("human")) {
    return `Main aapko ${config.SHOP.ownerContact} par connect karne ki koshish kar raha hoon. 🙏`;
  }

  if (msg.includes("payment") || msg.includes("bhada") || msg.includes("UPI")) {
    return `Payment ke liye: UPI: ${config.PAYMENT.upi}, QR code available, COD bhi hai. ${config.PAYMENT.note}`;
  }

  if (msg.includes("order") || msg.includes("kahan hai")) {
    return `Main owner se confirm karke batata hoon ki aapka order kahan hai. 🙏`;
  }

  return "Thodi der baad try karein 🙏";
}

module.exports = { getAIReply, buildSystemPrompt, searchProducts, getFallbackReply };