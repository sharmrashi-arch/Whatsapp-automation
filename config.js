// Shop aur bot ki saari settings yahan se manage kar sakte ho.
// Baad mein apni details yeh se change kar lena.

module.exports = {
  // Bot ka naam
  BOT_NAME: "Ganpati Assistant",

  // Shop ki details
  SHOP: {
    name: "Ganpati Emporium",
    tagline: "Stylish Kapde, Best Price Mein!",
    address: "Pundri, Kaithal, Haryana",
    ownerContact: "91XXXXXXXXXX", // apna WhatsApp number daalo (country code ke saath, bina +)
    timing: "Subah 9:00 se Shaam 8:00 tak",
  },

  // Products aur prices (sample data, baad mein change kar lena)
  products: [
    { name: "Cotton T-Shirt", price: "₹499" },
    { name: "Printed Shirt", price: "₹799" },
    { name: "Jeans Pant", price: "₹1299" },
    { name: "Kurta Pajama", price: "₹1499" },
    { name: "Ladies Suit", price: "₹1899" },
  ],

  // Gemini model ka naam (baad mein badal sakte ho)
  MODEL_NAME: "gemini-1.5-flash",

  // Rate limit: 1 minute mein max messages per customer
  RATE_LIMIT_MAX: 8,
  RATE_LIMIT_WINDOW_MS: 60000,

  // Typing delay range (seconds) - human jaisa feel ke liye
  TYPING_DELAY_MIN: 2,
  TYPING_DELAY_MAX: 4,
};
