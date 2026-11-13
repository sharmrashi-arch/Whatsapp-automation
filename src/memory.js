// Har customer ki pichli 10 baatein yaad rakhta hai taaki baatcheet natural lage.

const MAX_HISTORY = 10;

// memory: { senderId: [ {role: "user"/"model", parts: [{text: "..."}]} ] }
const memory = {};

// Customer ke liye naya message add karta hai, sirf last 10 rakhta hai
function addMessage(senderId, role, text) {
  if (!memory[senderId]) {
    memory[senderId] = [];
  }
  memory[senderId].push({ role, parts: [{ text }] });
  if (memory[senderId].length > MAX_HISTORY) {
    memory[senderId].shift(); // sabse purana message hata do
  }
}

// Customer ki history return karta hai
function getHistory(senderId) {
  return memory[senderId] || [];
}

// Customer ki history clear karta hai (optional use ke liye)
function clearHistory(senderId) {
  delete memory[senderId];
}

module.exports = { addMessage, getHistory, clearHistory };
