// Shop aur bot ki saari settings yahan se manage kar sakte ho.
// Baad mein apni details yeh se change kar lena.

module.exports = {
  // Bot ka naam
  BOT_NAME: "AI Creator Assistant",

  // Instagram account (yahan se easily change kar sakte ho)
  INSTAGRAM: {
    username: "r_565222",
  },

  // Creator/Brand ki details
  SHOP: {
    name: "r_565222",
    tagline: "AI Creator | Daily AI & Tech Updates | Tools, Tips & Trends 🤖",
    address: "Instagram: @r_565222",
    ownerContact: "9034632582",
    timing: "Roz 9 AM par nayi AI news",
  },

  // Products/Services aur prices (AI creator digital products)
  products: [
    { name: "AI Tools Course", price: "₹999" },
    { name: "ChatGPT Prompt Pack", price: "₹499" },
    { name: "AI Content Templates", price: "₹299" },
    { name: "1-on-1 AI Consultation", price: "₹1499" },
    { name: "Automation Setup Service", price: "₹2999" },
    { name: "Monthly AI Updates Subscription", price: "₹199" },
  ],

  // Gemini model ka naam (baad mein badal sakte ho)
  MODEL_NAME: "gemini-1.5-flash",

  // Rate limit: 1 minute mein max messages per customer
  RATE_LIMIT_MAX: 8,
  RATE_LIMIT_WINDOW_MS: 60000,

  // Typing delay range (seconds) - human jaisa feel ke liye
  TYPING_DELAY_MIN: 2,
  TYPING_DELAY_MAX: 4,
  // Payment details
  PAYMENT: {
    upi: "9034632582@fam",
    qrUrl: "https://via.placeholder.com/300?text=AI+Creator+QR",
    cod: "Digital products - instant delivery",
    note: "Roz nayi AI updates ke liye follow karo! 🤖",
  },

  // Order tracking (sample orders)
  ORDERS: {
    // Format: { "WA_NUMBER": { orderId, status, items, date } }
  },

  // Human handoff trigger words
  HUMAN_HANDOFF_WORDS: ["owner", "creator", "baat karo", "human", "agent", "support", "collab"],

  // Time-based greeting
  GREETINGS: {
    morning: "Suprabhat",
    afternoon: "Namaskar",
    evening: "Namaste",
    night: "Shubh raat",
  },

  // Analytics tracking
  ANALYTICS: {
    enabled: true,
    productViews: {}, // { productName: count }
    customerTimings: {}, // { hour: count }
  },
};
