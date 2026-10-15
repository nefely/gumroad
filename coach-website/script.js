const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

$("#year").textContent = new Date().getFullYear();

// ---------- Mobile menu ----------
const menuToggle = $(".menu-toggle");
const nav = $("#nav");
const setMenu = (open) => {
  nav.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
};
menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
$$("a", nav).forEach((link) => link.addEventListener("click", () => setMenu(false)));

// ---------- Background tone follows the section in the middle of the screen ----------
document.body.dataset.tone = "dawn";
const toneObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) document.body.dataset.tone = entry.target.dataset.tone;
    });
  },
  { rootMargin: "-45% 0px -45% 0px" }
);
$$("[data-tone]").forEach((section) => toneObserver.observe(section));

// ---------- Reveal headings on scroll ----------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.2 }
);
$$(".section h2, .stop").forEach((el) => {
  if (!el.classList.contains("stop")) el.classList.add("reveal");
  revealObserver.observe(el);
});

// ---------- Breathing orb: 4s in, 4s hold, 6s out, four rounds ----------
const orb = $(".orb");
const orbLabel = $(".orb-label");
const breathCount = $(".breath-count");
const PHASES = [
  { key: "in", label: "Breathe in", ms: 4000 },
  { key: "hold", label: "Hold", ms: 4000 },
  { key: "out", label: "Breathe out", ms: 6000 },
];
const ROUNDS = 4;
let breathTimer = null;

const stopBreathing = (label = "Tap to breathe", note = "") => {
  clearTimeout(breathTimer);
  breathTimer = null;
  delete orb.dataset.phase;
  orbLabel.textContent = label;
  breathCount.textContent = note;
};

const runPhase = (round, phase) => {
  if (phase === PHASES.length) {
    round += 1;
    phase = 0;
  }
  if (round > ROUNDS) {
    stopBreathing("Well done.", "Notice how you feel now.");
    breathTimer = setTimeout(() => stopBreathing(), 5000);
    return;
  }
  const { key, label, ms } = PHASES[phase];
  orb.dataset.phase = key;
  orbLabel.textContent = label;
  breathCount.textContent = `Breath ${round} of ${ROUNDS}`;
  breathTimer = setTimeout(() => runPhase(round, phase + 1), ms);
};

orb.addEventListener("click", () => {
  if (orb.dataset.phase) stopBreathing();
  else runPhase(1, 0);
});

// ---------- Thoughts: catch a few, get a gentle suggestion ----------
const SERVICES = {
  clarity: { name: "Clarity Coaching", letter: "finding some clarity" },
  calm: { name: "Calm & Balance", letter: "feeling calmer" },
  together: { name: "Together", letter: "my relationship" },
};
const thoughts = $$(".thought");
const matchName = $(".match-name");

const updateMatch = () => {
  const caught = thoughts.filter((t) => t.getAttribute("aria-pressed") === "true");
  $(".thought-empty").hidden = caught.length > 0;
  $(".thought-match").hidden = caught.length === 0;
  if (!caught.length) return;

  const tally = {};
  caught.forEach((t) => (tally[t.dataset.service] = (tally[t.dataset.service] || 0) + 1));
  const best = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0];
  $(".caught-count").textContent = caught.length;
  matchName.textContent = SERVICES[best].name;
  matchName.href = `#service-${best}`;
  matchName.dataset.service = best;
};

thoughts.forEach((thought) => {
  thought.addEventListener("click", () => {
    const pressed = thought.getAttribute("aria-pressed") === "true";
    thought.setAttribute("aria-pressed", String(!pressed));
    updateMatch();
  });
});
matchName.addEventListener("click", () => openTide($(`#service-${matchName.dataset.service}`)));

// ---------- Path: the line draws itself as you scroll ----------
const pathWrap = $(".path-wrap");
const pathDraw = $(".path-draw");
const drawPath = () => {
  const rect = pathWrap.getBoundingClientRect();
  const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - rect.top) / rect.height));
  pathDraw.style.strokeDashoffset = String(1 - progress);
};
drawPath();
window.addEventListener("scroll", drawPath, { passive: true });
window.addEventListener("resize", drawPath);

// ---------- Services: expanding tides ----------
const tides = $$(".tide");
const openTide = (tide) => {
  tides.forEach((t) => {
    const open = t === tide;
    t.classList.toggle("is-open", open);
    $(".tide-head", t).setAttribute("aria-expanded", String(open));
  });
};
const canHover = window.matchMedia("(hover: hover) and (min-width: 961px)");
tides.forEach((tide) => {
  $(".tide-head", tide).addEventListener("click", () => openTide(tide));
  tide.addEventListener("mouseenter", () => {
    if (canHover.matches) openTide(tide);
  });
});

// Pricing: single session vs package of six
$$(".toggle-option").forEach((option) => {
  option.addEventListener("click", () => {
    const plan = option.dataset.plan;
    $$(".toggle-option").forEach((o) => {
      const active = o === option;
      o.classList.toggle("is-active", active);
      o.setAttribute("aria-pressed", String(active));
    });
    $$(".amount, .per").forEach((el) => (el.textContent = el.dataset[plan]));
  });
});

// ---------- Letter form ----------
const form = $("#letter-form");
const nameInput = $("#l-name");
const emailInput = $("#l-email");
const serviceSelect = $("#l-service");
const daySelect = $("#l-day");
const signName = $("#sign-name");

// Today's date in the corner, like a real letter
$("#letter-date").textContent = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date());

// Next ten weekdays
const dayFormat = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" });
const date = new Date();
let added = 0;
while (added < 10) {
  date.setDate(date.getDate() + 1);
  if (date.getDay() === 0 || date.getDay() === 6) continue;
  daySelect.add(new Option(dayFormat.format(date)));
  added += 1;
}
daySelect.add(new Option("any day — I’m flexible"));

// "Start with…" buttons pre-fill the letter
$$("[data-pick]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const service = Object.values(SERVICES).find((s) => s.name === btn.dataset.pick);
    if (service) serviceSelect.value = service.letter;
  });
});

// Blanks grow with what you type
const fitBlank = (input) => {
  const length = Math.max(input.value.length, input.placeholder.length);
  input.size = Math.max(6, length + 1);
};
[nameInput, emailInput].forEach((input) => {
  fitBlank(input);
  input.addEventListener("input", () => {
    fitBlank(input);
    input.classList.remove("is-invalid");
  });
});
nameInput.addEventListener("input", () => {
  signName.textContent = nameInput.value.trim() || "you";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nameOk = nameInput.value.trim() !== "";
  const emailOk = emailInput.checkValidity() && emailInput.value.trim() !== "";
  nameInput.classList.toggle("is-invalid", !nameOk);
  emailInput.classList.toggle("is-invalid", !emailOk);
  $(".form-error").hidden = nameOk && emailOk;
  if (!nameOk) return nameInput.focus();
  if (!emailOk) return emailInput.focus();

  const data = new FormData(form);
  const body = [
    "Dear Clara,",
    "",
    `My name is ${data.get("name")} and I'd love to talk about ${data.get("service")}.`,
    `A good day for me would be ${data.get("day")}, ideally in the ${data.get("time")}.`,
    `You can reach me at ${data.get("email")}.`,
    data.get("ps") ? `\nP.S. ${data.get("ps")}` : "",
    "",
    `With warmth, ${data.get("name")}`,
  ].join("\n");

  window.location.href = `mailto:hello@stillwater.coach?subject=${encodeURIComponent(`Free call request — ${data.get("name")}`)}&body=${encodeURIComponent(body)}`;
  form.hidden = true;
  $(".letter-sent").hidden = false;
});
