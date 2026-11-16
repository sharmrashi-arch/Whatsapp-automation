// Shop aur bot ki saari settings yahan se manage kar sakte ho.
// Baad mein apni details yeh se change kar lena.

module.exports = {
  // Bot ka naam
  BOT_NAME: "Kashu Fashion Assistant",

  // Shop ki details
  SHOP: {
    name: "Kashu Fashion Pundri",
    tagline: "30 Saal ka Bharosha! Factory Rate Par Kapde, Aur ₹11000+ Par Milega Gold Lucky Draw!",
    address: "Karnal Chowk, Pundri, Haryana 136026",
    ownerContact: "9034632582",
    timing: "Subah 10:00 se Raat 9:00 tak",
  },

  // Products aur prices (sample data, baad mein change kar lena)
  products: [
    { name: "Ladies Unstitched Suit", price: "₹899" },
    { name: "Ladies Stitched Suit", price: "₹1499" },
    { name: "Bridal Lehenga", price: "₹5999" },
    { name: "Saree", price: "₹2499" },
    { name: "Kurta Pajama", price: "₹1299" },
    { name: "Family Festive Suit", price: "₹1999" },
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
    qrUrl: "https://via.placeholder.com/300?text=Kashu+Fashion+QR",
    cod: "Haan, COD available hai (Pundri ke andar)",
    note: "₹11000+ shopping par lucky draw jeetne ka chance hai! 🎁",
  },

  // Order tracking (sample orders)
  ORDERS: {
    // Format: { "WA_NUMBER": { orderId, status, items, date } }
  },

  // Human handoff trigger words
  HUMAN_HANDOFF_WORDS: ["owner", "manish", "baat karo", "human", "agent", "customer care", "support"],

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
