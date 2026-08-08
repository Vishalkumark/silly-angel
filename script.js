const reasons = [
  "Because every version of my future becomes more beautiful when you're in it.",
  "Because you make ordinary days feel magical.",
  "Because your smile fixes bad days without saying a single word.",
  "Because your happiness has quietly become my favorite priority.",
  "Because being with you feels effortless.",
  "Because you make me want to become a better man every single day.",
  "Because home is wherever you are.",
  "Because I want every sunrise and every sunset to be with you.",
  "Because life is too short to spend without my angel.",
  "Because your heart is the kindest place I've ever known.",
  "Because your little habits are my favorite memories.",
  "Because I don’t just admire you—I deeply cherish the person you are.",
  "Because your laugh is the soundtrack I never get tired of.",
  "Because even silence feels comfortable with you.",
  "Because you understand me in ways words never could.",
  "Because I want to hold your hand through every chapter of life.",
  "Because your dreams matter to me as much as my own.",
  "Because I want to celebrate every victory with you and face every challenge beside you.",
  "Because you're not just my GF; you're my safe place.",
  "Because your hugs feel like the world has finally slowed down.",
  "Because I still get butterflies when I think about you.",
  "Because your presence makes every place feel special.",
  "Because I want to grow old laughing at the same silly jokes with you.",
  "Because you're beautiful inside and out.",
  "Because kindness looks exactly like you.",
  "Because your care gives me strength I never knew I had.",
  "Because I want to be the reason behind your smile for the rest of our lives.",
  "Because your imperfections are perfect to me.",
  "Because I never have to pretend when I'm with you.",
  "Because I want to protect your heart the way you protect mine.",
  "Because every romantic story I admired led me to ours.",
  "Because you're the calm in my chaos.",
  "Because I want to build a thousand memories with you.",
  "Because you're my favorite \"good morning\" and my favorite \"good night.\"",
  "Because your eyes feel like home and heaven.",
  "Because your energy inspires me without even trying.",
  "Because I want to dance with you in the kitchen, even when there's no music.",
  "Because I want to annoy you forever... and secretly enjoy every second of it.",
  "Because I want to look at your face every morning I wake up.",
  "Because I want to be there when life is beautiful and when it gets difficult.",
  "Because every romantic song reminds me of you.",
  "Because forever doesn't seem long enough with you.",
  "Because I want our future kids to have your kindness and your smile.",
  "Because I can't imagine calling anyone else \"my 2nd half.\"",
  "Because I choose you today, tomorrow, and every day after that.",
  "Because I want our wrinkles to have stories worth telling.",
  "Because my heart feels complete when it's with you.",
  "Because being with you is the easiest and best decision I've ever made.",
  "Because if I had to choose again in every lifetime, I'd still choose you.",
  "Because among billions of people in this world... my heart found you, and it never wants to let go. ❤️"
];

let current = 0;

const screens = document.querySelectorAll(".screen");
const reasonText = document.getElementById("reasonText");
const reasonNumber = document.getElementById("reasonNumber");
const counter = document.getElementById("counter");
const progressBar = document.getElementById("progressBar");
const finalBtn = document.getElementById("finalBtn");

function showScreen(id) {
  screens.forEach(screen => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (id === "reasons") {
    current = 0;
    renderReason();
  }
}

function renderReason() {
  reasonText.textContent = reasons[current];
  reasonNumber.textContent = String(current + 1).padStart(2, "0");
  counter.textContent = `${current + 1} / ${reasons.length}`;
  progressBar.style.width = `${((current + 1) / reasons.length) * 100}%`;

  if (current === reasons.length - 1) {
    finalBtn.style.display = "block";
  } else {
    finalBtn.style.display = "none";
  }
}

function nextReason() {
  if (current < reasons.length - 1) {
    current++;
    renderReason();
  }
}

function prevReason() {
  if (current > 0) {
    current--;
    renderReason();
  }
}

function celebrate() {
  const message = document.getElementById("celebration");
  message.textContent = "YAYYYYY! 🥹❤️ Your Teddy is officially the happiest Teddy alive!";
  for (let i = 0; i < 28; i++) {
    setTimeout(() => createHeart(true), i * 45);
  }
}

function createHeart(big = false) {
  const heart = document.createElement("span");
  heart.textContent = ["♥", "♡", "❤", "✦"][Math.floor(Math.random() * 4)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (big ? 20 : 12 + Math.random() * 18) + "px";
  heart.style.animationDuration = (4 + Math.random() * 5) + "s";
  document.querySelector(".floating-hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 10000);
}

setInterval(() => createHeart(false), 900);

document.addEventListener("keydown", (e) => {
  const reasonsVisible = document.getElementById("reasons").classList.contains("active");
  if (!reasonsVisible) return;
  if (e.key === "ArrowRight") nextReason();
  if (e.key === "ArrowLeft") prevReason();
});
