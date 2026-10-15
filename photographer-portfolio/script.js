const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// Year + local studio clock
$("#year").textContent = new Date().getFullYear();
const clock = $("#clock");
const tick = () => {
  clock.textContent = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Kyiv",
  }).format(new Date());
};
tick();
setInterval(tick, 30_000);

// Mobile menu
const menuToggle = $(".menu-toggle");
const nav = $("#nav");
const setMenu = (open) => {
  nav.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.lastChild.textContent = open ? "Close" : "Menu";
  document.body.style.overflow = open ? "hidden" : "";
};
menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
$$("a", nav).forEach((link) => link.addEventListener("click", () => setMenu(false)));

// Seamless film strip: duplicate frames so the marquee can loop at -50%
const track = $(".filmstrip-track");
$$(".frame", track).forEach((frame) => {
  const copy = frame.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  track.append(copy);
});

// Scroll reveal
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
$$(".reveal").forEach((el) => revealObserver.observe(el));

// Statement: split into words and light them up with scroll progress
const statement = $(".statement-text");
const textNodes = [];
const walker = document.createTreeWalker(statement, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) textNodes.push(walker.currentNode);
textNodes.forEach((node) => {
  const frag = document.createDocumentFragment();
  node.textContent.split(/(\s+)/).forEach((part) => {
    if (!part) return;
    if (/^\s+$/.test(part)) {
      frag.append(part);
    } else {
      const span = document.createElement("span");
      span.className = "word";
      span.textContent = part;
      frag.append(span);
    }
  });
  node.replaceWith(frag);
});

const words = $$(".word", statement);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lightWords = () => {
  const rect = statement.getBoundingClientRect();
  const vh = window.innerHeight;
  // 0 when the text top hits 85% of the viewport, 1 when its bottom reaches 45%
  const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.4)));
  const lit = reducedMotion ? words.length : Math.round(progress * words.length);
  words.forEach((word, i) => word.classList.toggle("is-lit", i < lit));
};
lightWords();
window.addEventListener("scroll", lightWords, { passive: true });
window.addEventListener("resize", lightWords);

// Archive filters
const shots = $$(".shot");
const chips = $$(".chip");

$$("[data-count]").forEach((el) => {
  const key = el.dataset.count;
  el.textContent = key === "all" ? shots.length : shots.filter((s) => s.dataset.category === key).length;
});

const applyFilter = (filter) => {
  chips.forEach((chip) => {
    const active = chip.dataset.filter === filter;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
  shots.forEach((shot) => {
    shot.hidden = filter !== "all" && shot.dataset.category !== filter;
  });
};
chips.forEach((chip) => chip.addEventListener("click", () => applyFilter(chip.dataset.filter)));

// Series index: hover preview follows the cursor, click opens filtered archive
const preview = $(".cursor-preview");
const previewImg = $("img", preview);
const finePointer = window.matchMedia("(pointer: fine)").matches;

$$(".series-row").forEach((row) => {
  row.addEventListener("click", () => applyFilter(row.dataset.filter));
  if (!finePointer) return;
  row.addEventListener("mouseenter", () => {
    previewImg.src = row.dataset.preview;
    preview.classList.add("is-visible");
  });
  row.addEventListener("mouseleave", () => preview.classList.remove("is-visible"));
});

if (finePointer) {
  let x = 0, y = 0, cx = 0, cy = 0;
  window.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; });
  const follow = () => {
    cx += (x - cx) * 0.15;
    cy += (y - cy) * 0.15;
    preview.style.left = `${cx}px`;
    preview.style.top = `${cy}px`;
    requestAnimationFrame(follow);
  };
  follow();
}

// Lightbox with prev/next, keyboard and swipe
const lightbox = $(".lightbox");
const lbImg = $("img", lightbox);
let current = 0;

const visibleShots = () => shots.filter((s) => !s.hidden);

const show = (index) => {
  const list = visibleShots();
  current = (index + list.length) % list.length;
  const shot = list[current];
  const img = $("img", shot);
  lbImg.src = img.src.replace(/w=\d+/, "w=2000");
  lbImg.alt = img.alt;
  $(".lb-caption", lightbox).textContent = shot.dataset.caption;
  $(".lb-meta", lightbox).textContent = shot.dataset.meta;
  $(".lb-count", lightbox).textContent = `${String(current + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
};

shots.forEach((shot) => {
  shot.addEventListener("click", () => {
    show(visibleShots().indexOf(shot));
    lightbox.showModal();
  });
});

$(".lb-close").addEventListener("click", () => lightbox.close());
$(".lb-prev").addEventListener("click", () => show(current - 1));
$(".lb-next").addEventListener("click", () => show(current + 1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.close();
});
lightbox.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});

let touchX = null;
lightbox.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  touchX = null;
});

// Contact form: compose a mailto with the chosen inquiry type
$("#contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = `${data.get("type")} — ${data.get("name")}`;
  const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
  window.location.href = `mailto:studio@halflight.photo?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
