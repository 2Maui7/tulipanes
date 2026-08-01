const garden = document.getElementById("garden");
const penguinLayer = document.getElementById("penguinLayer");
const btn = document.getElementById("btn");
const card = document.getElementById("card");
const cardText = document.getElementById("cardText");
const resetBtn = document.getElementById("resetBtn");
const partyBtn = document.getElementById("partyBtn");
const confettiBox = document.getElementById("confetti");
const partyLayer = document.getElementById("partyLayer");
const partyMusic = document.getElementById("partyMusic");
const pulseRing = document.getElementById("pulseRing");
const fireflies = document.getElementById("fireflies");

let bloomed = false;
let partying = false;
let partyTimer = null;
let confettiRain = null;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── PALETTES ── */
const palettes = [
  ["#ff9ebb", "#e63956", "#9b112c"],
  ["#ffb703", "#fb8500", "#d45100"],
  ["#e0aaff", "#9d4edd", "#5a189a"],
  ["#ffc6ff", "#f72585", "#7209b7"],
  ["#ffd6ff", "#e879f9", "#a21caf"],
  ["#ffe8d6", "#ff9770", "#e76f51"],
];

const penguinSpeech = [
  "¡Nook Nook! 👑",
  "¡El más cool! 🕶️",
  "¡Feliz Amistad! 💖",
  "¡Un tulipán! 🌷",
  "¡Eres genial! ✨",
  "¡Abrazo congelado! ❄️",
];

const penguinAcc = [
  '<span class="pacc acc-top">👑</span>',
  '<span class="pacc acc-top">🎩</span>',
  '<span class="pacc acc-side">🌷</span>',
  '<span class="pacc acc-top">🎀</span>',
  '<span class="pacc acc-side">✨</span>',
  "",
];

/* ── TULIPS ── */
function makeTulip(i, n) {
  const t = document.createElement("div");
  t.className = "tulip";
  const pal = palettes[i % palettes.length];
  const angle = ((i - (n - 1) / 2) / n) * 1.4;
  const rx = 360 + (i % 3) * 30;
  const tx = Math.sin(angle) * rx;
  const ty = -Math.cos(angle) * 40 + (i % 2 ? 12 : -8);
  const rot = angle * 20 + (i % 2 ? 4 : -4);
  const sc = 0.82 + (i % 4) * 0.05;

  t.style.setProperty("--c1", pal[0]);
  t.style.setProperty("--c2", pal[1]);
  t.style.setProperty("--c3", pal[2]);
  t.style.setProperty("--tx", tx.toFixed(1) + "px");
  t.style.setProperty("--ty", ty.toFixed(1) + "px");
  t.style.setProperty("--rot", rot.toFixed(1) + "deg");
  t.style.setProperty("--s", sc.toFixed(2));
  t.style.setProperty("--sway-dur", (5.5 + (i % 3) * 1.2) + "s");
  t.style.setProperty("--delay", ((i * 140) % 1400) + "ms");
  t.style.setProperty("--intro-delay", (0.2 + i * 0.08) + "s");
  t.style.setProperty("--bloom-delay", (i * 0.12) + "s");
  t.style.setProperty("--z", 5 + Math.abs(i - n / 2));

  t.innerHTML = `
    <div class="aura"></div>
    <div class="bud">
      <div class="stamens">
        <span class="stamen s1"></span>
        <span class="stamen s2"></span>
        <span class="stamen s3"></span>
        <span class="pistil"></span>
      </div>
      <span class="petal p-back"></span>
      <span class="petal p-left"></span>
      <span class="petal p-right"></span>
      <span class="petal p-front"></span>
    </div>
    <div class="stem"></div>
    <div class="leaf leaf-l"></div>
    <div class="leaf leaf-r"></div>
  `;

  return t;
}

function renderGarden() {
  const n = 16;
  garden.innerHTML = "";
  for (let i = 0; i < n; i++) garden.appendChild(makeTulip(i, n));
}

/* ── PENGUINS ── */
function makePenguin(i, n) {
  const p = document.createElement("div");
  p.className = "penguin";
  const angle = ((i - (n - 1) / 2) / n) * 1.6;
  const rx = 400 + (i % 2) * 35;
  const px = Math.sin(angle) * rx;
  const py = -Math.cos(angle) * 25 - 18 + (i % 2 ? 18 : -12);
  const ps = 0.86 + (i % 3) * 0.07;

  p.style.setProperty("--px", px.toFixed(1) + "px");
  p.style.setProperty("--py", py.toFixed(1) + "px");
  p.style.setProperty("--ps", ps.toFixed(2));
  p.style.setProperty("--wdur", (4 + (i % 3) * 0.7) + "s");
  p.style.setProperty("--pdelay", (i * 0.22) + "s");
  p.style.setProperty("--pz", 20 + i);

  p.innerHTML = `
    <div class="bubble" id="bub${i}">${penguinSpeech[i % penguinSpeech.length]}</div>
    ${penguinAcc[i % penguinAcc.length]}
    <div class="pb">
      <div class="peye peye-l"></div>
      <div class="peye peye-r"></div>
      <div class="pbeak"></div>
      <div class="pblush pblush-l"></div>
      <div class="pblush pblush-r"></div>
      <div class="pbelly"></div>
      <div class="pflipper pflipper-l"></div>
      <div class="pflipper pflipper-r"></div>
    </div>
    <div class="pfeet">
      <div class="pfoot"></div>
      <div class="pfoot"></div>
    </div>
  `;

  p.addEventListener("click", (e) => {
    e.stopPropagation();
    const bub = document.getElementById("bub" + i);
    bub.classList.add("show");
    setTimeout(() => bub.classList.remove("show"), 2400);
  });

  return p;
}

function renderPenguins() {
  const n = 6;
  penguinLayer.innerHTML = "";
  for (let i = 0; i < n; i++) penguinLayer.appendChild(makePenguin(i, n));
}

/* ── PARTY PENGUINS ── */
const partySpeech = [
  "¡Fiesta! 🎉",
  "¡Baila! 💃",
  "🕺 ¡Conga! 🐧",
  "¡Salta! ⬆️",
  "🎶 Nook Nook 🎶",
  "¡Brinda! 🥂",
];

function makePartyPenguin(i, n) {
  const p = document.createElement("div");
  p.className = "penguin party";
  // Distribute across the full width in a gentle arc, each its own column.
  const t = n === 1 ? 0.5 : i / (n - 1);           // 0..1 left to right
  const spread = (t - 0.5) * 2;                      // -1..1
  const px = spread * (300 + (i % 2) * 22);          // wide horizontal separation
  const arc = Math.abs(spread) * 0.55;               // higher at the sides
  const py = -arc * 70 - (i % 2) * 16 - 6;           // staggered height
  const ps = 0.5 + (1 - arc) * 0.4 - (i % 3) * 0.02;

  p.style.setProperty("--px", px.toFixed(1) + "px");
  p.style.setProperty("--py", py.toFixed(1) + "px");
  p.style.setProperty("--ps", ps.toFixed(2));
  p.style.setProperty("--wdur", (1.1 + (i % 3) * 0.15) + "s");
  p.style.setProperty("--pdelay", (i * 0.06) + "s");
  p.style.setProperty("--pz", Math.round(40 + (1 - Math.abs(spread)) * 30));

  p.innerHTML = `
    <div class="bubble" id="pbub${i}">${partySpeech[i % partySpeech.length]}</div>
    <div class="party-hat"></div>
    <div class="pb">
      <div class="peye peye-l"></div>
      <div class="peye peye-r"></div>
      <div class="pbeak"></div>
      <div class="pblush pblush-l"></div>
      <div class="pblush pblush-r"></div>
      <div class="pbelly"></div>
      <div class="pflipper pflipper-l"></div>
      <div class="pflipper pflipper-r"></div>
    </div>
    <div class="pfeet">
      <div class="pfoot"></div>
      <div class="pfoot"></div>
    </div>
  `;

  p.addEventListener("click", (e) => {
    e.stopPropagation();
    const bub = document.getElementById("pbub" + i);
    if (!bub) return;
    bub.classList.add("show");
    setTimeout(() => bub.classList.remove("show"), 2400);
  });

  return p;
}

function renderPartyPenguins(count) {
  for (let i = 0; i < count; i++) partyLayer.appendChild(makePartyPenguin(i, count));
}

function removePartyPenguins() {
  partyLayer.querySelectorAll(".penguin.party").forEach((p) => {
    p.style.opacity = "0";
    p.style.transform = "translateX(-50%) translate(var(--px), var(--py)) scale(0)";
  });
  setTimeout(() => {
    partyLayer.querySelectorAll(".penguin.party").forEach((p) => p.remove());
  }, 600);
}

/* ── PARTY MUSIC ── */
const MUSIC_START = 40;
let musicAudio = null;
let wantMusic = false;

function startMusic() {
  wantMusic = true;
  if (!musicAudio) {
    musicAudio = document.createElement("audio");
    musicAudio.src = "audio/musaeleva.mp3";
    musicAudio.loop = true;
    musicAudio.setAttribute("preload", "auto");
    partyMusic.appendChild(musicAudio);
  }
  musicAudio.currentTime = MUSIC_START;
  musicAudio.volume = 0.7;
  musicAudio.play().catch(() => {});
  partyMusic.classList.add("show");
}

function stopMusic() {
  wantMusic = false;
  if (musicAudio) {
    musicAudio.pause();
    musicAudio.currentTime = MUSIC_START;
  }
  partyMusic.classList.remove("show");
}

function destroyMusic() {
  wantMusic = false;
  if (musicAudio) { musicAudio.pause(); musicAudio.remove(); musicAudio = null; }
  partyMusic.classList.remove("show");
}

/* ── PARTY MODE ── */
function setParty(val) {
  partying = val;
  document.body.classList.toggle("party", partying);
  partyBtn.classList.toggle("active", partying);
  partyBtn.textContent = partying ? "🎉 ¡Parar la fiesta! 🎉" : "🐧 ¡Fiesta de Pingüinos! 🎉";
  if (partying) {
    renderPartyPenguins(reduceMotion ? 3 : 5);
    spawnConfetti(reduceMotion ? 25 : 50);
    confettiRain = setInterval(() => spawnConfetti(reduceMotion ? 8 : 18), 1800);
    startMusic();
  } else {
    removePartyPenguins();
    if (confettiRain) { clearInterval(confettiRain); confettiRain = null; }
    stopMusic();
  }
}

/* ── CONFETTI ── */
function spawnConfetti(count) {
  const icons = ["🌸", "💖", "✨", "🌷", "⭐", "💛", "🎉", "🐧"];
  for (let i = 0; i < count; i++) {
    const c = document.createElement("div");
    c.className = "c-piece";
    c.textContent = icons[Math.floor(Math.random() * icons.length)];
    c.style.left = Math.random() * 100 + "%";
    c.style.fontSize = (1 + Math.random() * 1.3) + "rem";
    c.style.setProperty("--cdur", (3 + Math.random() * 3) + "s");
    c.style.setProperty("--cdelay", (Math.random() * 1.4) + "s");
    c.style.setProperty("--cspin", ((Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 720)) + "deg");
    c.style.setProperty("--cx", ((Math.random() * 200 - 100).toFixed(0)) + "px");
    confettiBox.appendChild(c);
  }
  setTimeout(() => (confettiBox.innerHTML = ""), 6500);
}

/* ── FIREFLIES ── */
function renderFireflies(count) {
  if (reduceMotion) return;
  fireflies.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const f = document.createElement("span");
    f.className = "firefly";
    f.style.left = Math.random() * 100 + "%";
    f.style.top = (20 + Math.random() * 65) + "%";
    f.style.setProperty("--fdur", (9 + Math.random() * 8) + "s");
    f.style.setProperty("--fdelay", (Math.random() * 10) + "s");
    f.style.setProperty("--fx", ((Math.random() * 120 - 60).toFixed(0)) + "px");
    f.style.setProperty("--fy", ((Math.random() * -90 - 20).toFixed(0)) + "px");
    fireflies.appendChild(f);
  }
}

/* ── CARD TEXT REVEAL ── */
function splitWords() {
  const words = cardText.textContent.trim().split(/\s+/);
  cardText.innerHTML = words
    .map((w, i) => `<span class="word" style="transition-delay:${0.35 + i * 0.035}s">${w}</span>`)
    .join(" ");
}

/* ── PULSE RING ── */
function firePulse() {
  pulseRing.classList.remove("go");
  void pulseRing.offsetWidth;
  pulseRing.classList.add("go");
}

/* ── BLOOM ── */
function setBloom(val) {
  bloomed = val;
  document.body.classList.toggle("bloomed", bloomed);
  if (bloomed) {
    firePulse();
    spawnConfetti(reduceMotion ? 30 : 80);
  } else if (partying) {
    setParty(false);
  }
  destroyMusic();
}

btn.addEventListener("click", () => setBloom(true));
resetBtn.addEventListener("click", () => setBloom(false));
partyBtn.addEventListener("click", () => setParty(!partying));

splitWords();
renderGarden();
renderPenguins();
renderFireflies(22);
