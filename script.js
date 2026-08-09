/* ---------------------------------------------------------
   Icon set (inline SVG, stroke-based, no external assets)
--------------------------------------------------------- */
const ICONS = {
  frontend: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 20h8M12 18v2"/></svg>',
  backend: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>',
  database: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/></svg>',
  tools: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 1 1-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 1 1 5.4-5.4l-3-3z"/></svg>',
  core: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/></svg>',
  cert: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="M8.5 12.5 7 21l5-2.5L17 21l-1.5-8.5"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 2 .6 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.5 2.9.6a2 2 0 0 1 1.8 2.1z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 11v5M8 8v.01M12 16v-3a2 2 0 0 1 4 0v3M12 13v3"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m8 6-6 6 6 6M16 6l6 6-6 6"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
};

document.querySelectorAll("[data-icon]").forEach(el => {
  const name = el.getAttribute("data-icon");
  if (ICONS[name]) el.innerHTML = ICONS[name];
});

/* ---------------------------------------------------------
   Rotating hero headline — smooth crossfade + rise, no cursor
--------------------------------------------------------- */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const rotatorTrack = document.getElementById("rotate-track");

if (rotatorTrack && !prefersReducedMotion){
  const words = Array.from(rotatorTrack.querySelectorAll(".rotator-word"));
  let current = 0;

  // Size the track to the widest word so layout doesn't jump
  function sizeTrack(){
    let max = 0;
    words.forEach(w => { max = Math.max(max, w.getBoundingClientRect().width); });
    rotatorTrack.style.width = Math.ceil(max) + "px";
  }
  sizeTrack();
  window.addEventListener("resize", sizeTrack);

  setInterval(() => {
    const next = (current + 1) % words.length;
    words[current].classList.remove("is-active");
    words[current].classList.add("is-leaving");
    words[next].classList.remove("is-leaving");
    // force reflow so the enter transition plays from the start state
    void words[next].offsetWidth;
    words[next].classList.add("is-active");

    setTimeout(() => { words[current].classList.remove("is-leaving"); }, 550);
    current = next;
  }, 2600);
}

/* ---------------------------------------------------------
   Reveal-on-scroll
--------------------------------------------------------- */
const revealTargets = document.querySelectorAll(".section, .hero-inner, .hero-code");
if ("IntersectionObserver" in window && !prefersReducedMotion){
  revealTargets.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(16px)";
    el.style.transition = "opacity .6s ease, transform .6s ease";
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(el => observer.observe(el));
}

/* ---------------------------------------------------------
   Active nav link highlight
--------------------------------------------------------- */
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main .section, .hero");

if ("IntersectionObserver" in window){
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          link.style.color = link.getAttribute("href") === `#${id}` ? "var(--ink)" : "";
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(sec => { if (sec.id) navObserver.observe(sec); });
}

/* ---------------------------------------------------------
   Copy-to-clipboard for contact tiles (email / phone)
--------------------------------------------------------- */
document.querySelectorAll(".tile-copy").forEach(tile => {
  tile.addEventListener("click", async () => {
    const value = tile.getAttribute("data-copy");
    try{
      await navigator.clipboard.writeText(value);
    }catch(err){
      const temp = document.createElement("textarea");
      temp.value = value;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }
    const actionIcon = tile.querySelector(".tile-action");
    const original = actionIcon.innerHTML;
    actionIcon.innerHTML = ICONS.check;
    tile.classList.add("copied");
    setTimeout(() => {
      actionIcon.innerHTML = original;
      tile.classList.remove("copied");
    }, 1500);
  });
});

/* ---------------------------------------------------------
   Dark / light theme toggle
--------------------------------------------------------- */
const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;

function setTheme(theme){
  root.setAttribute("data-theme", theme);
  try{ localStorage.setItem("ks-theme", theme); }catch(e){}
}

if (themeToggle){
  themeToggle.addEventListener("click", () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    setTheme(isDark ? "light" : "dark");
  });
}
