const TELEGRAM_CHANNEL_URL = "https://t.me/+sn2XE3ZtCfo4YTNk";
// TODO: replace with the real customer phone number when provided
const CONTACT_PHONE = "";

// Pinterest-inspired soft snowfall: layered near/mid/far drift
const LAYER_CONFIG = {
  far: { count: 8, sizeMin: 14, sizeMax: 22, durationMin: 22, durationMax: 32, opacity: 0.28 },
  mid: { count: 8, sizeMin: 22, sizeMax: 36, durationMin: 16, durationMax: 24, opacity: 0.48 },
  near: { count: 6, sizeMin: 34, sizeMax: 52, durationMin: 11, durationMax: 17, opacity: 0.72 },
};

const MOTIF_SVGS = [
  // soft sakura petal (primary snowfall motif from the inspo)
  `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M32 8c10 8 16 18 14 28-8 2-14-2-14-10 0 8-6 12-14 10-2-10 4-20 14-28z" fill="#f49cbb"/>
    <path d="M32 18c4 4 6 9 5 14-3 1-5-1-5-5 0 4-2 6-5 5-1-5 1-10 5-14z" fill="#fff4e8" opacity="0.45"/>
  </svg>`,
  // second petal angle
  `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M18 20c14-10 28-6 34 8-8 8-16 6-20-2-2 10-8 14-18 12 0-8 2-14 4-18z" fill="#f7a8c4"/>
  </svg>`,
  // wrapped candy
  `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M8 32l12-10v20L8 32zm44 0L40 22v20l12-10z" fill="#f49cbb"/>
    <rect x="18" y="22" width="28" height="20" rx="10" fill="#c9184a"/>
    <circle cx="27" cy="32" r="3" fill="#fff4e8"/>
    <circle cx="37" cy="32" r="3" fill="#fff4e8"/>
  </svg>`,
  // soft flower
  `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="32" cy="18" r="9" fill="#f49cbb"/>
    <circle cx="46" cy="28" r="9" fill="#f49cbb"/>
    <circle cx="40" cy="44" r="9" fill="#f49cbb"/>
    <circle cx="24" cy="44" r="9" fill="#f49cbb"/>
    <circle cx="18" cy="28" r="9" fill="#f49cbb"/>
    <circle cx="32" cy="32" r="8" fill="#fbb02d"/>
  </svg>`,
  // tiny note
  `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="14" y="12" width="36" height="40" rx="4" fill="#fff8f1" stroke="#edd9c8" stroke-width="2"/>
    <path d="M22 26h20M22 34h16M22 42h12" stroke="#c9184a" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,
  // soft star sparkle
  `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M32 8l5 14h15l-12 9 5 15-13-9-13 9 5-15-12-9h15z" fill="#fbb02d"/>
  </svg>`,
  // lollipop
  `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="32" cy="24" r="14" fill="#c9184a"/>
    <circle cx="32" cy="24" r="8" fill="#f49cbb"/>
    <rect x="30" y="36" width="4" height="18" rx="2" fill="#edd9c8"/>
  </svg>`,
];

function wireOrderButtons() {
  const links = document.querySelectorAll(".order-now");

  links.forEach((link) => {
    link.setAttribute("href", TELEGRAM_CHANNEL_URL);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  // FUTURE: add contextual order metadata once product variants and checkout flows are implemented.
}

function wirePhoneLink() {
  const phoneLink = document.getElementById("phone-link");
  if (!phoneLink) return;

  if (!CONTACT_PHONE) {
    phoneLink.setAttribute("aria-disabled", "true");
    phoneLink.textContent = "Phone coming soon";
    phoneLink.removeAttribute("href");
    phoneLink.style.opacity = "0.65";
    phoneLink.style.pointerEvents = "none";
    return;
  }

  const normalized = CONTACT_PHONE.replace(/\s+/g, "");
  phoneLink.setAttribute("href", `tel:${normalized}`);
  phoneLink.textContent = CONTACT_PHONE;
}

function createSnowfallItem(index, layerName, layer) {
  const node = document.createElement("div");
  // Bias toward petals for the Pinterest snowfall feel
  const motifIndex = index % 3 === 0 ? index % MOTIF_SVGS.length : index % 2;
  const motif = MOTIF_SVGS[motifIndex];

  node.className = `float-item float-${layerName}`;
  node.innerHTML = motif;

  const left = Math.random() * 100;
  const size = layer.sizeMin + Math.random() * (layer.sizeMax - layer.sizeMin);
  const duration = layer.durationMin + Math.random() * (layer.durationMax - layer.durationMin);
  const delay = -1 * (Math.random() * duration);

  // Organic petal sway amplitudes (Pinterest-style soft snowfall)
  const sway = 40 + Math.random() * 90;
  const sway1 = (Math.random() > 0.5 ? 1 : -1) * (sway * 0.35);
  const sway2 = (Math.random() > 0.5 ? 1 : -1) * (sway * 0.55);
  const sway3 = (Math.random() > 0.5 ? 1 : -1) * (sway * 0.4);
  const sway4 = (Math.random() > 0.5 ? 1 : -1) * (sway * 0.25);
  const spin = 180 + Math.random() * 220;

  node.style.left = `${left}%`;
  node.style.setProperty("--float-size", `${size}px`);
  node.style.setProperty("--layer-opacity", String(layer.opacity));
  node.style.setProperty("--sway-1", `${sway1}px`);
  node.style.setProperty("--sway-2", `${sway2}px`);
  node.style.setProperty("--sway-3", `${sway3}px`);
  node.style.setProperty("--sway-4", `${sway4}px`);
  node.style.setProperty("--spin", `${spin}deg`);
  node.style.animationDuration = `${duration}s`;
  node.style.animationDelay = `${delay}s`;

  return node;
}

function mountAnimatedBackground() {
  const bg = document.getElementById("floating-bg");
  if (!bg) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0;

  Object.entries(LAYER_CONFIG).forEach(([layerName, layer]) => {
    const count = reducedMotion ? Math.max(3, Math.floor(layer.count / 2)) : layer.count;

    for (let i = 0; i < count; i += 1) {
      const item = createSnowfallItem(index, layerName, layer);
      index += 1;

      if (reducedMotion) {
        item.style.top = `${6 + Math.random() * 84}%`;
        item.style.left = `${3 + Math.random() * 92}%`;
        item.style.animation = "none";
        item.style.opacity = String(layer.opacity * 0.85);
        item.style.transform = `rotate(${Math.random() * 50 - 25}deg)`;
      }

      bg.appendChild(item);
    }
  });

  if (!reducedMotion) {
    document.addEventListener("visibilitychange", () => {
      const playState = document.hidden ? "paused" : "running";
      bg.querySelectorAll(".float-item").forEach((item) => {
        item.style.animationPlayState = playState;
      });
    });
  }

  // FUTURE: allow seasonal floating motifs once brand campaigns are introduced.
}

function mountRevealAnimations() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nodes = document.querySelectorAll(".reveal");

  if (reducedMotion || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  nodes.forEach((node, index) => {
    node.style.transitionDelay = `${Math.min(index * 45, 280)}ms`;
    observer.observe(node);
  });
}

function mountPackageEntrance() {
  const cards = Array.from(document.querySelectorAll(".package-card"));
  if (!cards.length) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("is-in"));
    return;
  }

  document.documentElement.classList.add("js-ready");

  let pending = [];
  let flushId = 0;

  const flush = () => {
    flushId = 0;
    const batch = pending.splice(0);

    batch.forEach((card, index) => {
      card.style.transitionDelay = `${index * 70}ms`;
      card.classList.add("is-in");

      const clearDelay = (event) => {
        if (event.target !== card) return;
        if (event.propertyName !== "transform" && event.propertyName !== "opacity") return;
        card.style.transitionDelay = "0ms";
        card.removeEventListener("transitionend", clearDelay);
      };

      card.addEventListener("transitionend", clearDelay);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        pending.push(entry.target);
        observer.unobserve(entry.target);
      });

      if (pending.length && !flushId) {
        flushId = window.requestAnimationFrame(flush);
      }
    },
    { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
  );

  cards.forEach((card) => observer.observe(card));
}

wireOrderButtons();
wirePhoneLink();
mountAnimatedBackground();
mountRevealAnimations();
mountPackageEntrance();
