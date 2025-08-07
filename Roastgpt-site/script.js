
let isPremium = false;
let usedBasic = new Set();
let usedPremium = new Set();
let roastData = { basic: [], premium: [] };

fetch('roasts.json')
  .then(response => response.json())
  .then(data => roastData = data);

function toggleTheme() {
  document.body.classList.toggle("dark-theme");
}

function greetUser() {
  appendMessage("bot", isPremium ? "Hn bhai aa gya gaand jlwane, bta thodi fry kru ya tal du pri?" : "Or bhai aa gya roast krwane, bta kis level ka roast kru tujhe m aaj?");
}

function sendMessage() {
  const input = document.getElementById("user-input");
  const msg = input.value.trim();
  if (!msg) return;
  appendMessage("user", msg);
  input.value = "";

  const list = isPremium ? roastData.premium : roastData.basic;
  const usedSet = isPremium ? usedPremium : usedBasic;
  const availableRoasts = list.filter(r => !usedSet.has(r));
  if (availableRoasts.length === 0) usedSet.clear();
  const filtered = list.filter(r => !usedSet.has(r));
  const random = Math.floor(Math.random() * filtered.length);
  const roast = filtered[random];
  usedSet.add(roast);
  appendMessage("bot", roast);
}

function appendMessage(sender, text) {
  const messages = document.getElementById("messages");
  const div = document.createElement("div");
  div.className = `message ${sender}`;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;
  div.appendChild(bubble);
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function showPaymentPopup() {
  alert("[DEMO] Redirecting to payment gateway... Payment successful! ✅ Premium unlocked.");
  isPremium = true;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("user-input").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      sendMessage();
    }
  });
});
