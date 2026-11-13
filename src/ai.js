// Gemini AI se jawab latane ka kaam yahan hota hai.
// System prompt config.js ki details se banta hai.

const { GoogleGenerativeAI } = require("@google/generative-ai");
const config = require("../config");
const { errorLog, replyLog } = require("./utils");

// Gemini client setup (API key .env se aati hai)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: config.MODEL_NAME });

// System prompt config.js ki details se banata hai
function buildSystemPrompt() {
  const productsList = config.products.map((p) => `- ${p.name}: ${p.price}`).join("\n");

  return `Aap ${config.BOT_NAME} hain, jo ${config.SHOP.name} ke liye WhatsApp AI assistant hain.

Shop ki details:
- Naam: ${config.SHOP.name}
- Tagline: ${config.SHOP.tagline}
- Address: ${config.SHOP.address}
- Timing: ${config.SHOP.timing}
- Owner contact: ${config.SHOP.ownerContact}

Products aur prices:
${productsList}

Rules:
1. Hinglish mein, chhota (2-4 line) friendly aur polite jawab dein.
2. WhatsApp formatting use karein (*bold*, line breaks, thode emojis), lekin zyada nahi.
3. Sirf config.js ki details ke basis par jawab dein. Agar pata na ho toh bolen "Main owner se confirm karke batata hoon", guess mat karein.
4. Agar customer owner se baat karna chahe ya naraz ho, toh owner ka contact dein: ${config.SHOP.ownerContact}.
5. Sirf text queries ka jawab dein.
`;
}

// Customer ke message ka jawab Gemini se latata hai
async function getAIReply(senderId, userMessage, getHistory) {
  try {
    const history = getHistory(senderId);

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

module.exports = { getAIReply, buildSystemPrompt };
