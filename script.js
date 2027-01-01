const $ = (s) => document.querySelector(s);
let lang = "en";
let entered = false;
let playing = false;
const audio = $("#siteAudio");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const cursor = $(".cursor-glow");
window.addEventListener("pointermove", (event) => {
  cursor.style.left = `${event.clientX}px`;
  cursor.style.top = `${event.clientY}px`;
}, { passive: true });

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = next;
  document.body.dir = next === "ar" ? "rtl" : "ltr";
  $("#langToggle").textContent = next === "en" ? "عربي" : "English";
  document.querySelectorAll("[data-en][data-ar]").forEach((el) => {
    el.innerHTML = el.dataset[next];
  });
  $(".letter-body").textContent = $(".letter-body").dataset[next].replace(/\\n/g, "\n");
  updateDaysTogether();
}
$("#langToggle").addEventListener("click", () => setLanguage(lang === "en" ? "ar" : "en"));

function showPlayer() {
  $("#musicPlayer").classList.add("visible");
}
function updateMusicUI(state) {
  const labels = {
    playing: ["Ⅱ", "PLAYING", "SOUND ON"],
    paused: ["▶", "PAUSED", "SOUND OFF"],
    ready: ["▶", "READY", "SOUND OFF"],
    error: ["!", "AUDIO ERROR", "CHECK FILE"]
  };
  const [button, status, sound] = labels[state];
  $("#musicToggle").textContent = button;
  $("#musicStatus").textContent = status;
  $("#soundLabel").textContent = sound;
  playing = state === "playing";
}
async function startMusic() {
  showPlayer();
  try {
    // This call is made directly from the visitor's click gesture.
    await audio.play();
    updateMusicUI("playing");
  } catch (error) {
    updateMusicUI("error");
    $("#musicStatus").title = "The browser could not play Sweet.mp3. Check that the audio file is present and try again.";
  }
}

$("#enterButton").addEventListener("click", () => {
  if (entered) return;
  entered = true;
  showPlayer();
  $("#home").classList.add("entered");
  startMusic();
  $("#story").scrollIntoView({ behavior: "smooth" });
});

$("#soundToggle").addEventListener("click", () => {
  showPlayer();
  if (audio.paused) startMusic();
  else {
    audio.pause();
    updateMusicUI("paused");
  }
});

$("#musicToggle").addEventListener("click", async () => {
  if (audio.paused) await startMusic();
  else {
    audio.pause();
    updateMusicUI("paused");
  }
});

audio.addEventListener("play", () => updateMusicUI("playing"));
audio.addEventListener("pause", () => {
  if (audio.currentTime > 0 && !audio.ended) updateMusicUI("paused");
});
audio.addEventListener("ended", () => {
  // loop=true should restart automatically; this is a defensive fallback.
  audio.currentTime = 0;
  audio.play().catch(() => updateMusicUI("error"));
});
audio.addEventListener("error", () => updateMusicUI("error"));

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = $(anchor.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Inclusive relationship-day counter: 18 Sep 2026 is day 1; 26 Dec 2026 is day 100.
function updateDaysTogether() {
  const start = new Date(2026, 8, 18);
  start.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const elapsed = Math.floor((today - start) / 86400000) + 1;
  const count = Math.max(0, elapsed);
  const node = $("#daysTogether");
  if (node) {
    const locale = lang === "ar" ? "ar-SA" : "en-US";
    const target = count;
    // Count smoothly from the current value; the displayed total remains date-driven.
    const current = Number(node.dataset.value || 0);
    const startValue = Number.isFinite(current) ? current : 0;
    const duration = 1150;
    const startTime = performance.now();
    node.dataset.value = String(target);
    node.classList.remove("counting");
    void node.offsetWidth;
    node.classList.add("counting");
    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      const value = Math.round(startValue + (target - startValue) * eased);
      node.textContent = value.toLocaleString(locale);
      if (progress < 1) requestAnimationFrame(tick);
      else {
        node.textContent = target.toLocaleString(locale);
        node.classList.remove("counting");
      }
    };
    requestAnimationFrame(tick);
  }
}

setLanguage("en");
updateDaysTogether();
