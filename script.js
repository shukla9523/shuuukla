/* ============================================================
   For Pummy ❤️ — Will You Forgive Me?
   script.js — Vanilla JS, clean & organized
   ============================================================ */

"use strict";

/* ------------------------------------------------------------
   Small helpers
   ------------------------------------------------------------ */
const $  = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const rand = (min, max) => Math.random() * (max - min) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/* ------------------------------------------------------------
   Screen transitions
   ------------------------------------------------------------ */
function showScreen(id) {
  $$(".screen").forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add("active");
    window.scrollTo(0, 0);
  }
}

/* ------------------------------------------------------------
   Typewriter
   ------------------------------------------------------------ */
function typeText(el, text, speed = 42, done) {
  const chars = Array.from(text);
  let i = 0;
  el.classList.remove("hidden");
  el.textContent = "";
  (function step() {
    if (i <= chars.length) {
      el.textContent = chars.slice(0, i).join("");
      i += 1;
      setTimeout(step, speed);
      return;
    }
    if (done) done();
  })();
}

function typeLines(container, lines, opts = {}) {
  const { speed = 42, gap = 520, startDelay = 350, done } = opts;
  container.innerHTML = "";
  let idx = 0;
  const next = () => {
    if (idx >= lines.length) {
      if (done) done();
      return;
    }
    const p = document.createElement("p");
    p.className = "type-line";
    container.appendChild(p);
    typeText(p, lines[idx], speed, () => {
      idx += 1;
      setTimeout(next, gap);
    });
  };
  setTimeout(next, startDelay);
}

/* ------------------------------------------------------------
   Toast
   ------------------------------------------------------------ */
let toastTimer = null;
function showToast(msg, ms = 2600) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), ms);
}

/* ------------------------------------------------------------
   Particles — hearts, sparkles, confetti
   ------------------------------------------------------------ */
const HEARTS = ["❤️", "💖", "💕", "💘", "💗", "💓"];

function spawnBurst(x, y, count = 8) {
  const layer = $("#burstLayer");
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("span");
    el.className = "burst";
    el.textContent = pick(HEARTS);
    const angle = (Math.PI * 2 * i) / count + rand(0, 0.6);
    const dist = rand(50, 150);
    el.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    el.style.setProperty("--dy", Math.sin(angle) * dist + "px");
    el.style.setProperty("--rot", rand(-90, 90) + "deg");
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.fontSize = rand(14, 30) + "px";
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1300);
  }
}

function spawnSparkles(count = 18) {
  const layer = $("#burstLayer");
  const chars = ["✦", "✧", "⋆", "✩"];
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("span");
    el.className = "sparkle";
    el.textContent = pick(chars);
    el.style.left = rand(5, 95) + "vw";
    el.style.top = rand(10, 90) + "vh";
    el.style.fontSize = rand(12, 26) + "px";
    el.style.animationDelay = rand(0, 0.6) + "s";
    layer.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
}

const CONFETTI_COLORS = ["#ff4d6d", "#ff8fab", "#c084fc", "#ffd166", "#9d4edd", "#ffffff"];

function makeConfetti(count = 120) {
  const layer = $("#confettiLayer");
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement("span");
    el.className = "confetti";
    el.style.left = rand(0, 100) + "vw";
    el.style.background = pick(CONFETTI_COLORS);
    el.style.width = rand(6, 14) + "px";
    el.style.height = rand(10, 18) + "px";
    el.style.borderRadius = Math.random() > 0.5 ? "50%" : "3px";
    el.style.animationDuration = rand(2.6, 5) + "s";
    el.style.animationDelay = rand(0, 0.9) + "s";
    layer.appendChild(el);
    setTimeout(() => el.remove(), 6500);
  }
}

/* ------------------------------------------------------------
   Background — stars & floating hearts
   ------------------------------------------------------------ */
function buildStars() {
  const wrap = $("#stars");
  const count = window.innerWidth < 600 ? 45 : 90;
  for (let i = 0; i < count; i += 1) {
    const s = document.createElement("span");
    s.className = "star";
    s.style.left = rand(0, 100) + "%";
    s.style.top = rand(0, 100) + "%";
    const size = rand(1, 3.4) + "px";
    s.style.width = size;
    s.style.height = size;
    s.style.animationDuration = rand(2, 6) + "s";
    s.style.animationDelay = rand(0, 4) + "s";
    wrap.appendChild(s);
  }
}

function buildFloatHearts() {
  const wrap = $("#floatHearts");
  const count = window.innerWidth < 600 ? 8 : 14;
  for (let i = 0; i < count; i += 1) {
    const h = document.createElement("span");
    h.className = "fh";
    h.textContent = pick(HEARTS);
    h.style.left = rand(2, 96) + "%";
    h.style.fontSize = rand(16, 34) + "px";
    h.style.animationDuration = rand(10, 18) + "s";
    h.style.animationDelay = rand(-16, 0) + "s";
    h.addEventListener("click", (e) => {
      e.stopPropagation();
      spawnBurst(e.clientX, e.clientY, 6);
      h.remove();
    });
    wrap.appendChild(h);
  }
}

/* ------------------------------------------------------------
   Loading screen
   ------------------------------------------------------------ */
function runLoading() {
  const fill = $("#progressFill");
  const pct = $("#progressText");
  const steps = [0, 25, 50, 75, 99];
  let i = 0;
  const tick = () => {
    if (i >= steps.length) {
      $("#loadingDone").classList.remove("hidden");
      setTimeout(() => $("#enterBtn").classList.remove("hidden"), 500);
      return;
    }
    fill.style.width = steps[i] + "%";
    pct.textContent = steps[i] + "%";
    i += 1;
    setTimeout(tick, i <= 3 ? 480 : 720);
  };
  setTimeout(tick, 400);
}

/* ------------------------------------------------------------
   Intro
   ------------------------------------------------------------ */
function runIntro() {
  typeText($("#introLine1"), "Hey Pummy... ❤️", 55, () => {
    setTimeout(() => {
      typeText($("#introLine2"), "Ek important sawaal hai...", 55, () => {
        setTimeout(() => {
          typeText($("#introLine3"), "Will you forgive me?", 60, () => {
            $("#glowHeart").classList.remove("hidden");
            setTimeout(() => $("#startBtn").classList.remove("hidden"), 450);
          });
        }, 380);
      });
    }, 420);
  });
}

/* ------------------------------------------------------------
   Screen 1 — Confession
   ------------------------------------------------------------ */
function runConfession() {
  const bh = $("#brokenHeart");
  bh.classList.remove("hidden");
  bh.classList.remove("cracked");
  void bh.offsetWidth;
  bh.classList.add("cracked");

  typeLines($("#confLines"), [
    "Pummy...",
    "Main jaanta hoon maine bahut badi galti ki.",
    "Main tumhara birthday wish karna bhul gaya. 🥺",
    "Believe me... mujhe iska bahut guilt hai."
  ], { speed: 45, gap: 620, done: () => {
    setTimeout(() => $("#confContinue").classList.remove("hidden"), 400);
  }});
}

/* ------------------------------------------------------------
   Screen 2 — Memories
   ------------------------------------------------------------ */
function runMemories() {
  const mems = $$("#screen-memories .memory");
  mems.forEach((m, i) => {
    setTimeout(() => m.classList.add("show"), 350 + i * 700);
  });
  setTimeout(() => {
    $("#memMessage").classList.remove("hidden");
    setTimeout(() => $("#memHearts").classList.remove("hidden"), 400);
    setTimeout(() => $("#memContinue").classList.remove("hidden"), 900);
  }, 400 + mems.length * 700);
}

/* ------------------------------------------------------------
   Screen 3 — Apology letter
   ------------------------------------------------------------ */
function runApology() {
  const letter = $("#letterCard");
  letter.classList.remove("hidden");
  setTimeout(() => $("#apologyActions").classList.remove("hidden"), 3800);
}

let sorryCount = 0;
const SORRY_LINES = [
  "Sorry 🥺",
  "Please maaf kar do na... 🙏",
  "Main pakka ab kabhi nahi bhoolunga ❤️",
  "Tu sabse best hai... main galat hoon 😭",
  "Pyaar se maaf kar de na... 😅❤️"
];

$("#sorryBtn").addEventListener("click", () => {
  sorryCount += 1;
  $("#sorryCount").textContent = sorryCount;
  showToast(SORRY_LINES[(sorryCount - 1) % SORRY_LINES.length]);
  if (sorryCount === 5) {
    $("#sorryBtn").textContent = "Okay enough... I think you know I'm sorry now 😂❤️";
    $("#sorryBtn").disabled = true;
    $("#sorryBtn").style.opacity = "0.75";
  }
});

/* ------------------------------------------------------------
   Screen 4 — The main question (YES / NO)
   ------------------------------------------------------------ */
const noPleas = [
  "Are you sure? 🥺",
  "Pummy please... 🥹",
  "Ek chance aur? ❤️",
  "Birthday bhi bhool gaya tha... ab maaf bhi nahi karogi? 😭",
  "Achha baba... sorryyyyy! 🥺❤️",
  "NO button thak gaya hai 😂",
  "Chalo pehle sorry accept karo... phir gussa kar lena 😂❤️"
];

let noAttempts = 0;
let noBtnDone = false;

function setupQuestion() {
  noAttempts = 0;
  noBtnDone = false;
  const noBtn = $("#noBtn");
  noBtn.textContent = "NO 😤";
  noBtn.classList.remove("give-in", "dodging", "hidden");
  noBtn.style.left = "";
  noBtn.style.top = "";
  noBtn.style.position = "";
  noBtn.disabled = false;
  $("#surpriseBtn").classList.add("hidden");
  $("#plea").textContent = "Koi bhi jawab do... dil se ❤️";
}

function moveNoButton() {
  const btn = $("#noBtn");
  const margin = 14;
  const w = btn.offsetWidth || 110;
  const h = btn.offsetHeight || 52;
  const maxX = Math.max(margin, window.innerWidth - w - margin);
  const maxY = Math.max(margin, window.innerHeight - h - margin);
  const x = margin + Math.random() * Math.max(1, maxX - margin);
  const y = margin + Math.random() * Math.max(1, maxY - margin);
  btn.classList.add("dodging");
  btn.style.left = x + "px";
  btn.style.top = y + "px";
}

function handleNo() {
  const noBtn = $("#noBtn");
  const card = $("#questionCard");

  if (noBtnDone) {
    finalNo();
    return;
  }

  if (noAttempts >= 6) {
    noBtnDone = true;
    noBtn.textContent = "Okay fine 😭❤️";
    noBtn.classList.add("give-in");
    noBtn.classList.remove("dodging");
    noBtn.style.left = "";
    noBtn.style.top = "";
    noBtn.style.position = "";
    $("#plea").textContent = noPleas[5];
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
    return;
  }

  $("#plea").textContent = noPleas[noAttempts];
  noAttempts += 1;
  moveNoButton();
  card.classList.remove("shake");
  void card.offsetWidth;
  card.classList.add("shake");

  if (noAttempts >= 3) {
    $("#surpriseBtn").classList.remove("hidden");
  }
}

function finalNo() {
  const noBtn = $("#noBtn");
  noBtn.classList.add("hidden");
  $("#plea").textContent = noPleas[6];
  showToast(noPleas[6]);
  setTimeout(() => startCelebration(), 1000);
}

/* ------------------------------------------------------------
   YES celebration
   ------------------------------------------------------------ */
function startCelebration() {
  showScreen("screen-yes");

  makeConfetti(150);
  spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 26);
  spawnSparkles(22);
  setTimeout(() => makeConfetti(60), 900);

  typeText($("#yesTitle"), "Yessssss! 🥹❤️", 70, () => {
    typeLines($("#yesLines"), [
      "Thank you Pummy...",
      "Mujhe pata tha meri Pummy ka dil bahut bada hai.",
      "Ab promise yaad hai na?",
      "19 August + 20 August = Double Birthday Celebration 🎂❤️"
    ], { speed: 45, gap: 650, done: () => {
      setTimeout(() => {
        $("#dealLine").classList.remove("hidden");
        $("#yesButtons").classList.remove("hidden");
        spawnSparkles(14);
      }, 500);
    }});
  });
}

/* ------------------------------------------------------------
   Final surprise (cinematic)
   ------------------------------------------------------------ */
function startSurprise() {
  showScreen("screen-surprise");
  const cinema = $("#cinemaLines");
  const title = $("#cinemaTitle");
  const sorry = $("#sorryLines");

  cinema.innerHTML = "";
  title.classList.add("hidden");
  title.textContent = "";
  sorry.innerHTML = "";
  $("#promiseCard").classList.add("hidden");
  window.scrollTo(0, 0);

  typeLines(cinema, [
    "Pummy...",
    "Ek chhoti si baat...",
    "Birthday miss ho gaya...",
    "But you...",
    "...are not someone I want to miss.",
    "18 June 2026 se jo story start hui...",
    "Usko main sirf 2 months ki story nahi banana chahta.",
    "Main chahta hoon...",
    "Har birthday.",
    "Har memory.",
    "Har stupid fight.",
    "Har cute moment.",
    "Har aam wala moment. 🥭😂",
    "Sab tumhare saath."
  ], { speed: 48, gap: 420, startDelay: 500, done: () => {
    setTimeout(() => {
      typeText(title, "Happy Birthday, Pummy ❤️", 60, () => {
        setTimeout(() => showSorryLines(), 1000);
      });
    }, 500);
  }});
}

function showSorryLines() {
  typeLines($("#sorryLines"), [
    "Sorry for being late.",
    "Sorry for making you wait.",
    "Sorry for the guilt I gave you.",
    "But thank you for being you."
  ], { speed: 46, gap: 420, done: () => {
    setTimeout(() => {
      const card = $("#promiseCard");
      card.classList.remove("hidden");
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 700);
  }});
}

/* ------------------------------------------------------------
   Extra cute interactions
   ------------------------------------------------------------ */
$("#hiddenMsgBtn").addEventListener("click", (e) => {
  showToast("PS: Punjabi song ready rakhna... 🎵❤️");
  spawnBurst(e.clientX, e.clientY, 8);
});

$("#character").addEventListener("click", () => {
  showToast("Please forgive Akash 🥺", 2000);
});

/* ------------------------------------------------------------
   Wire up navigation buttons
   ------------------------------------------------------------ */
$("#enterBtn").addEventListener("click", () => {
  showScreen("screen-intro");
  runIntro();
});

$("#startBtn").addEventListener("click", () => {
  showScreen("screen-confession");
  runConfession();
});

$("#confContinue").addEventListener("click", () => {
  showScreen("screen-memories");
  runMemories();
});

$("#memContinue").addEventListener("click", () => {
  showScreen("screen-apology");
  runApology();
});

$("#apologyContinue").addEventListener("click", () => {
  showScreen("screen-question");
  setupQuestion();
});

$("#yesBtn").addEventListener("click", () => {
  startCelebration();
});

$("#noBtn").addEventListener("mouseenter", () => {
  if (noBtnDone) return;
  handleNo();
});

$("#noBtn").addEventListener("touchstart", (e) => {
  e.preventDefault();
  if (noBtnDone) {
    handleNo();
    return;
  }
  handleNo();
}, { passive: false });

$("#noBtn").addEventListener("click", () => {
  handleNo();
});

$("#surpriseBtn").addEventListener("click", () => startSurprise());
$("#surpriseMain").addEventListener("click", () => startSurprise());
$("#surpriseAlt").addEventListener("click", () => startSurprise());

/* ------------------------------------------------------------
   Init
   ------------------------------------------------------------ */
buildStars();
buildFloatHearts();
runLoading();