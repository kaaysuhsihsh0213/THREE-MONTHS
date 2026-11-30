/* ===== Three Months of Us — script ===== */

/* ------------------------------------------------------------------
   EDIT YOUR WORDS HERE ✏️
   Everything she will read lives in this block: captions, the four
   messages and the letter. Change the text between the quotes and save.
------------------------------------------------------------------- */

const PHOTOS = [
  { src: "photo1.png",  caption: "The sunny day you waved at the camera and I couldn't stop smiling." },
  { src: "photo2.png",  caption: "You in yellow, making an ordinary day look pretty special." },
  { src: "photo3.png",  caption: "Standing next to you just feels easy." },
  { src: "photo4.png",  caption: "You laughing, me being dramatic. Honestly, so us. 😭" },
  { src: "photo5.png",  caption: "That smile. I never get tired of it." },
  { src: "photo6.png",  caption: "My arm around you, and the biggest smile on my face." },
  { src: "photo7.png",  caption: "You fixing my collar like it's the most normal thing in the world." },
  { src: "photo8.png",  caption: "A festive night made better by standing next to you." },
  { src: "photo9.png",  caption: "A quiet little moment I'll always want to keep." },
  { src: "photo10.png", caption: "Last one for now, but definitely not the last of us." }
];

const MEMORIES_END_TEXT = "Ten little memories, and so many more waiting for us. ❤️";

const MESSAGES = [
  {
    title: "A Little Reminder",
    icon: "💗",
    text: "Just a reminder that you're special to me, even on the most ordinary days. ❤️"
  },
  {
    title: "When You Overthink",
    icon: "🫶",
    text: "Don't let your overthinking make you forget how much you matter. You don't have to be perfect to be appreciated."
  },
  {
    title: "A Little Smile",
    icon: "😊",
    text: "Official reminder: You're dating a certified idiot who is genuinely happy to have you in his life. 😭❤️"
  },
  {
    title: "Us",
    icon: "💞",
    text: "Three months of little moments, random conversations, silly arguments and memories. I'm glad we're creating this story together."
  }
];

/* Each item is one paragraph of the letter. */
const LETTER = [
  "Hey, Jaanuu. ❤️",
  "Happy three months to us!",
  "Sometimes I think about how this little journey started, and it makes me happy to realise that we've already created so many memories together.",
  "Three months might sound like a small amount of time, but these months have given me so many little moments to remember.",
  "I know we won't always have perfect days. Sometimes we'll misunderstand each other, sometimes we'll get annoyed, and sometimes things might not go exactly how we want.",
  "But I hope we always try to understand each other, communicate honestly and make each other feel valued.",
  "Thank you for being part of my life and for all the little moments we've shared.",
  "I don't know what every upcoming day will look like, but I'm happy that we're creating this story together, one memory at a time.",
  "I hope this little website makes you smile because you deserve to feel appreciated.",
  "Happy three months, Jaanuu. ❤️",
  "With love,<br>Your favourite idiot. 😭❤️"
];

/* ------------------------------------------------------------------
   The code below makes everything work. No need to change it.
------------------------------------------------------------------- */

const $ = (id) => document.getElementById(id);

const welcome   = $("welcome");
const main      = $("main");
const openBtn   = $("openBtn");
const memoryBox = $("memoryBox");
const memoryCard = $("memoryCard");
const memoryImg = $("memoryImg");
const captionEl = $("caption");
const progressEl = $("progress");
const nextBtn   = $("nextBtn");
const memoryEnd = $("memoryEnd");
const cardsEl   = $("cards");
const envelope  = $("envelope");
const envHint   = $("envHint");
const letterEl  = $("letter");
const finalEl   = $("final");
const replayBtn = $("replayBtn");

let index = 0;
let busy = false;
const timers = [];

function later(fn, ms) {
  const t = setTimeout(fn, ms);
  timers.push(t);
  return t;
}
function clearTimers() {
  while (timers.length) clearTimeout(timers.pop());
}

/* ---------- Floating hearts and stars ---------- */
function buildSky() {
  const sky = $("sky");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hearts = ["💗", "💖", "💕", "🤍", "💗"];

  for (let i = 0; i < 22; i++) {
    const s = document.createElement("span");
    s.className = "star";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDuration = 2.5 + Math.random() * 3 + "s";
    s.style.animationDelay = Math.random() * 3 + "s";
    sky.appendChild(s);
  }
  if (reduce) return;
  for (let i = 0; i < 14; i++) {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = hearts[i % hearts.length];
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = 14 + Math.random() * 18 + "px";
    h.style.animationDuration = 11 + Math.random() * 10 + "s";
    h.style.animationDelay = Math.random() * 12 + "s";
    h.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
    sky.appendChild(h);
  }
}

/* ---------- Opening screen ---------- */
function playWelcome() {
  welcome.hidden = false;
  welcome.classList.remove("leaving", "step2", "step3");
  // restart the title animation
  const title = welcome.querySelector(".welcome-title");
  title.style.animation = "none";
  void title.offsetWidth;
  title.style.animation = "";
  later(() => welcome.classList.add("step2"), 1500);
  later(() => welcome.classList.add("step3"), 2600);
}

function openWorld() {
  welcome.classList.add("leaving");
  later(() => {
    welcome.hidden = true;
    main.hidden = false;
    main.classList.remove("reveal");
    void main.offsetWidth;
    main.classList.add("reveal");
    window.scrollTo(0, 0);
  }, 800);
}

/* ---------- Memories slideshow ---------- */
function showMemory(i) {
  const p = PHOTOS[i];
  memoryImg.src = p.src;
  memoryImg.alt = "Memory " + (i + 1);
  captionEl.textContent = p.caption;
  progressEl.textContent = "Memory " + (i + 1) + " of " + PHOTOS.length;
  nextBtn.textContent = "Next Memory ❤️";
}

function nextMemory() {
  if (busy) return;
  busy = true;
  memoryCard.classList.add("fade");

  later(() => {
    if (index < PHOTOS.length - 1) {
      index++;
      showMemory(index);
      // wait for the new image before fading back in (avoids a flash)
      const done = () => { memoryCard.classList.remove("fade"); busy = false; };
      if (memoryImg.complete) { done(); }
      else {
        memoryImg.onload = done;
        memoryImg.onerror = done;
      }
    } else {
      // after the tenth photo
      memoryCard.hidden = true;
      memoryEnd.hidden = false;
      progressEl.hidden = true;
      nextBtn.hidden = true;
      memoryBox.classList.add("finished");
      busy = false;
    }
  }, 400);
}

function resetMemories() {
  index = 0;
  busy = false;
  memoryCard.hidden = false;
  memoryCard.classList.remove("fade");
  memoryEnd.hidden = true;
  progressEl.hidden = false;
  nextBtn.hidden = false;
  memoryBox.classList.remove("finished");
  showMemory(0);
}

/* ---------- Message cards ---------- */
function buildCards() {
  cardsEl.innerHTML = "";
  MESSAGES.forEach((m, i) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "msg-card";
    card.setAttribute("aria-expanded", "false");
    card.innerHTML =
      '<span class="msg-title"><span></span><span class="icon" aria-hidden="true"></span></span>' +
      '<span class="msg-body"><span><p></p></span></span>';
    card.querySelector(".msg-title span:first-child").textContent = m.title;
    card.querySelector(".icon").textContent = m.icon;
    card.querySelector("p").textContent = m.text;
    card.addEventListener("click", () => {
      const open = card.classList.toggle("open");
      card.setAttribute("aria-expanded", String(open));
    });
    cardsEl.appendChild(card);
  });
}

/* ---------- Letter ---------- */
function buildLetter() {
  letterEl.innerHTML = "";
  LETTER.forEach((line, i) => {
    const p = document.createElement("p");
    if (i === LETTER.length - 1) p.className = "sign";
    p.innerHTML = line;
    letterEl.appendChild(p);
  });
}

function openLetter() {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  envHint.hidden = true;

  later(() => {
    envelope.classList.add("gone");
  }, 800);

  later(() => {
    envelope.hidden = true;
    letterEl.hidden = false;
    letterEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 1400);

  // the final screen appears just below the letter
  later(() => {
    finalEl.hidden = false;
  }, 2600);
}

function resetLetter() {
  envelope.classList.remove("open", "gone");
  envelope.hidden = false;
  envHint.hidden = false;
  letterEl.hidden = true;
  finalEl.hidden = true;
}

/* ---------- Replay ---------- */
function replay() {
  clearTimers();
  window.scrollTo({ top: 0, behavior: "smooth" });
  later(() => {
    main.hidden = true;
    resetMemories();
    buildCards();
    resetLetter();
    playWelcome();
    window.scrollTo(0, 0);
  }, 500);
}

/* ---------- Start ---------- */
openBtn.addEventListener("click", openWorld);
nextBtn.addEventListener("click", nextMemory);
envelope.addEventListener("click", openLetter);
replayBtn.addEventListener("click", replay);
memoryEnd.textContent = MEMORIES_END_TEXT;

buildSky();
buildCards();
buildLetter();
showMemory(0);
playWelcome();
