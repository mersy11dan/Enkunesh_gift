const TELEGRAM_CHANNEL_URL = "https://t.me/+sn2XE3ZtCfo4YTNk";
// TODO: replace with the real customer phone number when provided
const CONTACT_PHONE = "";

const FLOATING_ITEM_COUNT = 13;
const FLOATING_DURATION_MIN_SECONDS = 14;
const FLOATING_DURATION_RANGE_SECONDS = 12;

const MOTIF_SVGS = [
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
  // jelly cube candy
  `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="16" y="18" width="32" height="28" rx="6" fill="#89c2d9" opacity="0.9"/>
    <rect x="20" y="22" width="24" height="8" rx="3" fill="#fff8f1" opacity="0.55"/>
  </svg>`,
  // petal
  `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M32 8c14 10 18 24 0 48C14 32 18 18 32 8z" fill="#bacdb0"/>
  </svg>`,
  // note card
  `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="14" y="12" width="36" height="40" rx="4" fill="#fff8f1" stroke="#edd9c8" stroke-width="2"/>
    <path d="M22 26h20M22 34h16M22 42h12" stroke="#c9184a" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,
  // tiny star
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

function createFloatingItem(index) {
  const node = document.createElement("div");
  const motif = MOTIF_SVGS[index % MOTIF_SVGS.length];

  node.className = "float-item";
  node.innerHTML = motif;

  const left = Math.random() * 96;
  const duration = FLOATING_DURATION_MIN_SECONDS + Math.random() * FLOATING_DURATION_RANGE_SECONDS;
  const delay = -1 * (Math.random() * duration);
  const driftX = -48 + Math.random() * 96;
  const driftR = -70 + Math.random() * 140;
  const size = 28 + Math.random() * 28;

  node.style.left = `${left}%`;
  node.style.setProperty("--float-size", `${size}px`);
  node.style.animationDuration = `${duration}s`;
  node.style.animationDelay = `${delay}s`;
  node.style.setProperty("--drift-x", `${driftX}px`);
  node.style.setProperty("--drift-r", `${driftR}deg`);

  return node;
}

function mountAnimatedBackground() {
  const bg = document.getElementById("floating-bg");
  if (!bg) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const count = reducedMotion ? 9 : FLOATING_ITEM_COUNT;

  for (let i = 0; i < count; i += 1) {
    const item = createFloatingItem(i);

    if (reducedMotion) {
      item.style.top = `${8 + Math.random() * 82}%`;
      item.style.left = `${4 + Math.random() * 90}%`;
      item.style.animation = "none";
      item.style.opacity = "0.4";
      item.style.transform = `rotate(${Math.random() * 40 - 20}deg)`;
    }

    bg.appendChild(item);
  }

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

wireOrderButtons();
wirePhoneLink();
mountAnimatedBackground();
mountRevealAnimations();
