// Welcome message template jo pehli baat message karne par bheja jata hai.
// Bold heading, emojis aur chhota menu shamil hai.

const config = require("../config");

function getWelcomeMessage() {
  const lines = [
    `*${config.SHOP.name}* 🛍️`,
    `${config.SHOP.tagline}`,
    "",
    "Namaste! Main ${config.BOT_NAME} hoon, aapka AI assistant. 🙏",
    "",
    "*Chhota Menu:*",
    "👉 Products aur prices poochein",
    "👉 Shop ka address aur timing poochein",
    "👉 Order place karein",
    "👉 Owner se baat karne ke liye likhein 'owner'",
    "",
    `${config.SHOP.address} | ${config.SHOP.timing}`,
    "",
    "Aap kaise madad chahte hain?",
  ];
  return lines.join("\n");
}

module.exports = { getWelcomeMessage };
