const messages = [
  "May your brain cells stay hydrated🧃🧠",
  "May your notes be legible and your curve be generous 📈🍀",
  "Manifesting an A+💫📖",
  "Go react with success like an exothermic process 🔥",
  "May the MCQ be merciful.",
  "Exam tip: cry a little, slay a lot 💅📘",
  "Sleep? Never heard of her. But good luck anyway!",
  "Remember: D for diploma. (But you’re gonna get an A 😉)",
  "You’re not nervous — you’re just doing a pre-test exothermic reaction 🔥🧠",
];

const emojis = ["🍀", "✨", "⭐", "💫", "🌟", "💖", "🎉", "🎊", "🌈", "🦄"];

const messageEl = document.getElementById("message");
const buttonEl = document.getElementById("luckButton");
const particlesContainer = document.getElementById("particlesContainer");

let messagePosition = "above";

function showMessage() {
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];

  messageEl.textContent = randomMessage;
  messageEl.classList.remove("show");

  setTimeout(() => {
    messageEl.classList.add("show");
  }, 10);
}

function createParticle(x, y) {
  const particle = document.createElement("div");
  particle.className = "particle";

  const emoji = emojis[Math.floor(Math.random() * emojis.length)];
  particle.textContent = emoji;

  const startX = x + (Math.random() - 0.5) * 100;
  const startY = y + (Math.random() - 0.5) * 100;

  particle.style.left = startX + "px";
  particle.style.top = startY + "px";
  particle.style.fontSize = 15 + Math.random() * 15 + "px";

  const angle = (Math.random() - 0.5) * 60;
  const distance = 100 + Math.random() * 100;
  const endX = startX + Math.cos((angle * Math.PI) / 180) * distance;
  const endY = startY + Math.sin((angle * Math.PI) / 180) * distance - 200;

  particle.style.setProperty("--end-x", endX + "px");
  particle.style.setProperty("--end-y", endY + "px");

  particlesContainer.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 2000);
}

function createConfetti(x, y) {
  const particleCount = 15;
  for (let i = 0; i < particleCount; i++) {
    setTimeout(() => {
      createParticle(x, y);
    }, i * 30);
  }
}

/** 
 * Slightly hacky solution, but it works.
 * FYI, no point to spam this — it's free and won't affect me heh
 */
function notifyLong() {
  fetch("https://hooks.zapier.com/hooks/catch/25340941/u8d3o9l/", {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      page_name: "Luck",
    }),
  })
    .then(() => {
      console.log(`Sent message to Long`);
    })
    .catch((error) => console.error(`Error sending message to Long: ${error}`));
}

buttonEl.addEventListener("click", function (e) {
  const rect = buttonEl.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  showMessage();
  createConfetti(x, y);

  messagePosition = messagePosition === "above" ? "below" : "above";
});

window.addEventListener("load", () => {
  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
  notifyLong();
});
