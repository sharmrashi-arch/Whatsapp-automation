// Welcome message template jo pehli baat message karne par bheja jata hai.
// Bold heading, emojis aur chhota menu shamil hai.

const config = require("../config");

function getWelcomeMessage() {
  const lines = [
    `*${config.SHOP.name}* 🤖`,
    `${config.SHOP.tagline}`,
    "",
    `Namaste! Main ${config.BOT_NAME} hoon. 🙏`,
    "",
    "*Chhota Menu:*",
    "👉 AI tools aur prices poochein",
    "👉 Aaj ki AI news maangein",
    "👉 Course/service ke baare mein jaanein",
    "👉 Creator se baat karne ke liye likhein 'creator'",
    "",
    `${config.SHOP.address} | ${config.SHOP.timing}`,
    "",
    "Aap kaise madad chahte hain?",
  ];
  return lines.join("\n");
}

module.exports = { getWelcomeMessage };
