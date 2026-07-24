// ── DOM ELEMENTS ──
const tulipGarden = document.getElementById("tulipGarden");
const penguinField = document.getElementById("penguinField");
const bloomBtn = document.getElementById("bloomBtn");
const btnText = document.getElementById("btnText");
const funnyTooltip = document.getElementById("funnyTooltip");
const friendshipCard = document.getElementById("friendshipCard");
const resetBtn = document.getElementById("resetBtn");
const danceBtn = document.getElementById("danceBtn");
const colorBtn = document.getElementById("colorBtn");
const audioToggle = document.getElementById("audioToggle");
const audioIcon = document.getElementById("audioIcon");
const confettiContainer = document.getElementById("confettiContainer");
const firefliesContainer = document.getElementById("firefliesContainer");

// ── APP STATE ──
let isBloomed = false;
let isAudioMuted = false;
let audioCtx = null;

// ── COLOR PALETTES ──
const tulipPalettes = [
  { light: "#ff9ebb", mid: "#e63956", dark: "#9b112c" }, // Rose Crimson
  { light: "#ffb703", mid: "#fb8500", dark: "#d45100" }, // Sunset Amber
  { light: "#e0aaff", mid: "#9d4edd", dark: "#5a189a" }, // Royal Violet
  { light: "#ffc6ff", mid: "#f72585", dark: "#7209b7" }, // Orchid Pink
  { light: "#ffd6ff", mid: "#e879f9", dark: "#a21caf" }, // Soft Pastel Pink
  { light: "#ffe8d6", mid: "#ff9770", dark: "#e76f51" }, // Peach Coral
];

// ── FUNNY BUTTON TEXTS & TOOLTIPS ──
const funnyButtonPhrases = [
  "¡Púchale al botoncito coqueto! 😜",
  "¡Abracadabra Tulipán! 🌷✨",
  "¡Tócame con amooor! 💖",
  "¡Púchale aquí, guapo/a! 🚀",
  "¡Apretadito pero bonito! 🔓",
];

const funnyTooltips = [
  "⚠️ Peligro: Puede causar ternura extrema",
  "✨ 100% libre de espinas y 100% amor",
  "🐧 Los pingüinos están impacientes",
  "🌷 ¡Presiona para la magia!",
];

// ── WEB AUDIO SYNTHESIZER ──
function initAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

function playBloomAudio() {
  if (isAudioMuted || !audioCtx) return;
  
  const notes = [329.63, 415.30, 493.88, 659.25, 830.61]; // E Major Arpeggio
  notes.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.1);
    
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime + idx * 0.1);
    gain.gain.exponentialRampToValueAtTime(0.2, audioCtx.currentTime + idx * 0.1 + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + idx * 0.1 + 1.2);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(audioCtx.currentTime + idx * 0.1);
    osc.stop(audioCtx.currentTime + idx * 0.1 + 1.3);
  });
}

function playPenguinAudio() {
  if (isAudioMuted || !audioCtx) return;
  
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc.type = "triangle";
  osc.frequency.setValueAtTime(600, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.15);
  
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
  
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc.start();
  osc.stop(audioCtx.currentTime + 0.22);
}

// ── BUILD FIREFLIES ──
function renderFireflies() {
  firefliesContainer.innerHTML = "";
  for (let i = 0; i < 18; i += 1) {
    const firefly = document.createElement("div");
    firefly.className = "firefly";
    firefly.style.left = `${Math.random() * 100}%`;
    firefly.style.top = `${Math.random() * 85}%`;
    firefly.style.setProperty("--duration", `${6 + Math.random() * 6}s`);
    firefly.style.setProperty("--fx", `${-40 + Math.random() * 80}px`);
    firefly.style.setProperty("--fy", `${-60 + Math.random() * 40}px`);
    firefly.style.animationDelay = `${Math.random() * 5}s`;
    firefliesContainer.appendChild(firefly);
  }
}

// ── TULIP CREATION ──
function createTulip(index, total) {
  const tulip = document.createElement("div");
  tulip.className = "tulip";
  
  const palette = tulipPalettes[index % tulipPalettes.length];
  
  // Arrange in semi-circular natural depth arc
  const angle = ((index - (total - 1) / 2) / total) * 1.3;
  const radiusX = 380 + (index % 3) * 35;
  const tx = Math.sin(angle) * radiusX;
  const ty = -Math.cos(angle) * 45 + (index % 2 === 0 ? -10 : 15);
  const rot = angle * 22 + (index % 2 === 0 ? -4 : 4);
  const scale = 0.82 + (index % 4) * 0.06;
  const swayDur = `${5.5 + (index % 3) * 1.2}s`;
  const delay = `${(index * 150) % 1500}ms`;

  tulip.style.setProperty("--c-light", palette.light);
  tulip.style.setProperty("--c-mid", palette.mid);
  tulip.style.setProperty("--c-dark", palette.dark);
  tulip.style.setProperty("--tx", `${tx.toFixed(1)}px`);
  tulip.style.setProperty("--ty", `${ty.toFixed(1)}px`);
  tulip.style.setProperty("--rot", `${rot.toFixed(1)}deg`);
  tulip.style.setProperty("--scale", scale.toFixed(2));
  tulip.style.setProperty("--sway-dur", swayDur);
  tulip.style.setProperty("--delay", delay);
  tulip.style.zIndex = Math.floor(10 + Math.abs(index - total / 2));

  tulip.innerHTML = `
    <div class="bloom-aura"></div>
    <div class="tulip-head">
      <div class="stamen-cluster">
        <span class="stamen s1"></span>
        <span class="stamen s2"></span>
        <span class="stamen s3"></span>
        <span class="pistil"></span>
      </div>
      <div class="bud-core">
        <span class="petal petal-back"></span>
        <span class="petal petal-left"></span>
        <span class="petal petal-right"></span>
        <span class="petal petal-front"></span>
      </div>
    </div>
    <div class="tulip-stem"></div>
    <div class="tulip-leaf left"></div>
    <div class="tulip-leaf right"></div>
  `;

  tulip.addEventListener("click", () => {
    if (isBloomed) {
      playPenguinAudio();
      spawnConfettiBurstAround(tulip);
    }
  });

  return tulip;
}

function renderGarden() {
  const totalTulips = 16;
  tulipGarden.innerHTML = "";
  for (let i = 0; i < totalTulips; i += 1) {
    tulipGarden.appendChild(createTulip(i, totalTulips));
  }
}

// ── PENGUIN CREATION ──
const penguinConfigs = [
  { accessory: `<span class="acc-crown p-accessory">👑</span>`, speech: "¡Nook Nook! 👑" },
  { accessory: `<span class="acc-glasses p-accessory">🕶️</span>`, speech: "¡El más cool del jardín! 🕶️" },
  { accessory: `<span class="acc-bowtie p-accessory">🎀</span>`, speech: "¡Feliz Día de la Amistad! 💖" },
  { accessory: `<span class="acc-flower p-accessory">🌷</span>`, speech: "¡Un tulipán para ti! 🌷" },
  { accessory: `<span class="acc-crown p-accessory">🎩</span>`, speech: "¡Eres una persona genial! ✨" },
  { accessory: ``, speech: "¡Abrazo congelado! ❄️🤗" },
];

function createPenguin(index, total) {
  const penguin = document.createElement("div");
  penguin.className = "penguin";
  
  const config = penguinConfigs[index % penguinConfigs.length];
  const angle = ((index - (total - 1) / 2) / total) * 1.5;
  const radiusX = 420 + (index % 2) * 40;
  const px = Math.sin(angle) * radiusX;
  const py = -Math.cos(angle) * 30 - 20 + (index % 2 === 0 ? -15 : 20);
  const pscale = 0.88 + (index % 3) * 0.08;
  const wdur = `${4 + (index % 3) * 0.8}s`;
  const pdelay = `${index * 0.25}s`;

  penguin.style.setProperty("--px", `${px.toFixed(1)}px`);
  penguin.style.setProperty("--py", `${py.toFixed(1)}px`);
  penguin.style.setProperty("--pscale", pscale.toFixed(2));
  penguin.style.setProperty("--wdur", wdur);
  penguin.style.setProperty("--pdelay", pdelay);
  penguin.style.zIndex = Math.floor(20 + index);

  penguin.innerHTML = `
    <div class="speech-bubble" id="speech-${index}">${config.speech}</div>
    ${config.accessory}
    <div class="p-body">
      <div class="p-eye left"></div>
      <div class="p-eye right"></div>
      <div class="p-beak"></div>
      <div class="p-blush left"></div>
      <div class="p-blush right"></div>
      <div class="p-belly"></div>
      <div class="p-flipper left"></div>
      <div class="p-flipper right"></div>
    </div>
    <div class="p-feet">
      <div class="p-foot"></div>
      <div class="p-foot"></div>
    </div>
  `;

  penguin.addEventListener("click", (e) => {
    e.stopPropagation();
    playPenguinAudio();
    const bubble = document.getElementById(`speech-${index}`);
    if (bubble) {
      bubble.classList.add("active");
      setTimeout(() => bubble.classList.remove("active"), 2400);
    }
  });

  return penguin;
}

function renderPenguins() {
  const totalPenguins = 6;
  penguinField.innerHTML = "";
  for (let i = 0; i < totalPenguins; i += 1) {
    penguinField.appendChild(createPenguin(i, totalPenguins));
  }
}

// ── CONFETTI SYSTEM ──
function spawnConfetti(count = 70) {
  const icons = ["🌸", "💖", "✨", "🌷", "⭐", "💛", "🎉"];
  for (let i = 0; i < count; i += 1) {
    const confetti = document.createElement("div");
    confetti.className = "confetti-item";
    confetti.innerText = icons[Math.floor(Math.random() * icons.length)];
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.fontSize = `${1.1 + Math.random() * 1.4}rem`;
    confetti.style.setProperty("--dur", `${3 + Math.random() * 3}s`);
    confetti.style.setProperty("--delay", `${Math.random() * 1.5}s`);
    confetti.style.setProperty("--spin", `${360 + Math.random() * 720}deg`);
    confettiContainer.appendChild(confetti);
  }

  setTimeout(() => {
    confettiContainer.innerHTML = "";
  }, 6000);
}

function spawnConfettiBurstAround(element) {
  const rect = element.getBoundingClientRect();
  const icons = ["✨", "🌷", "💖", "🌸"];
  for (let i = 0; i < 12; i += 1) {
    const p = document.createElement("div");
    p.className = "confetti-item";
    p.innerText = icons[Math.floor(Math.random() * icons.length)];
    p.style.left = `${rect.left + rect.width / 2 + (-40 + Math.random() * 80)}px`;
    p.style.top = `${rect.top + (-20 + Math.random() * 40)}px`;
    p.style.fontSize = "1.2rem";
    p.style.setProperty("--dur", `${1.5 + Math.random()}s`);
    p.style.setProperty("--spin", `${180 + Math.random() * 360}deg`);
    confettiContainer.appendChild(p);
  }
}

// ── BLOOM STATE TOGGLE ──
function setBloomState(bloomed) {
  isBloomed = bloomed;
  document.body.classList.toggle("bloomed", isBloomed);

  if (isBloomed) {
    playBloomAudio();
    spawnConfetti(90);
  }
}

// ── EVENT LISTENERS ──
bloomBtn.addEventListener("click", () => {
  initAudio();
  setBloomState(true);
});

resetBtn.addEventListener("click", () => {
  setBloomState(false);
});

danceBtn.addEventListener("click", () => {
  initAudio();
  playBloomAudio();
  spawnConfetti(100);
  // Trigger speech bubbles on all penguins
  const bubbles = document.querySelectorAll(".speech-bubble");
  bubbles.forEach((b, idx) => {
    setTimeout(() => {
      b.classList.add("active");
      setTimeout(() => b.classList.remove("active"), 2500);
    }, idx * 250);
  });
});

colorBtn.addEventListener("click", () => {
  initAudio();
  playPenguinAudio();
  // Shuffle palettes
  tulipPalettes.sort(() => Math.random() - 0.5);
  renderGarden();
  if (isBloomed) {
    document.body.classList.add("bloomed");
  }
});

audioToggle.addEventListener("click", () => {
  initAudio();
  isAudioMuted = !isAudioMuted;
  audioIcon.innerText = isAudioMuted ? "🔇" : "🔊";
});

// Interactive Funny Hover Effect on Button
bloomBtn.addEventListener("mouseenter", () => {
  const randomPhrase = funnyButtonPhrases[Math.floor(Math.random() * funnyButtonPhrases.length)];
  const randomTooltip = funnyTooltips[Math.floor(Math.random() * funnyTooltips.length)];
  btnText.innerText = randomPhrase;
  funnyTooltip.querySelector("span:last-child").innerText = randomTooltip;
});

// Pointer Parallax
window.addEventListener("pointermove", (e) => {
  const px = (e.clientX / window.innerWidth - 0.5) * 2;
  const py = (e.clientY / window.innerHeight - 0.5) * 2;
  document.documentElement.style.setProperty("--pointer-x", px.toFixed(3));
  document.documentElement.style.setProperty("--pointer-y", py.toFixed(3));
});

// INITIALIZE PAGE
renderFireflies();
renderGarden();
renderPenguins();
