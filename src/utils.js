// Console mein sundar aur rangeen logs dikhane ke helper functions.
// Koi external paid library nahi use ki, sirf ANSI colors.

const config = require("../config");

// ANSI color codes
const colors = {
  reset: "\x1b[0m",
  bright: "\x1b[1m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
};

// Number ko do-digit mein banata hai (09 vs 9)
function pad(n) {
  return n < 10 ? "0" + n : n;
}

// Current time HH:MM:ss return karta hai
function getTime() {
  const now = new Date();
  return pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());
}

// Colorful log print karta hai
function log(message, color = "cyan") {
  const c = colors[color] || colors.cyan;
  console.log(`${colors.bright}${c}[${getTime()}]${colors.reset} ${message}`);
}

// Customer ke message ka log
function customerLog(sender, message) {
  log(`MSG from ${sender}: ${message}`, "green");
}

// Bot ke reply ka log
function replyLog(sender, reply) {
  log(`REPLY to ${sender}: ${reply}`, "blue");
}

// Error log
function errorLog(msg) {
  log(`ERROR: ${msg}`, "red");
}

// 2-4 second ka random delay (human jaisa feel)
async function humanDelay() {
  const min = config.TYPING_DELAY_MIN * 1000;
  const max = config.TYPING_DELAY_MAX * 1000;
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;
  await new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = { log, customerLog, replyLog, errorLog, humanDelay, colors };
