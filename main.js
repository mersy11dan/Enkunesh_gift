const TELEGRAM_CHANNEL_URL = "https://t.me/+sn2XE3ZtCfo4YTNk";
const FLOATING_ITEM_COUNT = 11;
const FLOATING_DURATION_MIN_SECONDS = 20;
const FLOATING_DURATION_RANGE_SECONDS = 14;

const FALLING_ITEMS = [
  { src: "./public/products/candy-wrapped-jelly.jpg", alt: "" },
  { src: "./public/products/flower-keychains.jpg", alt: "" },
  { src: "./public/products/sticky-note-smile.jpg", alt: "" },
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

function createFloatingItem(index) {
  const node = document.createElement("figure");
  const type = FALLING_ITEMS[index % FALLING_ITEMS.length];
  const photo = document.createElement("img");

  node.className = "float-item float-photo";
  photo.src = type.src;
  photo.alt = type.alt;
  photo.loading = "lazy";
  photo.decoding = "async";
  node.appendChild(photo);

  const left = Math.random() * 98;
  const duration = FLOATING_DURATION_MIN_SECONDS + Math.random() * FLOATING_DURATION_RANGE_SECONDS;
  const delay = -1 * (Math.random() * duration);
  const driftX = -34 + Math.random() * 68;
  const driftR = -55 + Math.random() * 110;
  const size = 40 + Math.random() * 24;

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
  const count = reducedMotion ? 8 : FLOATING_ITEM_COUNT;

  for (let i = 0; i < count; i += 1) {
    const item = createFloatingItem(i);

    if (reducedMotion) {
      item.style.top = `${6 + Math.random() * 86}%`;
      item.style.left = `${2 + Math.random() * 94}%`;
      item.style.animation = "none";
      item.style.opacity = "0.22";
      item.style.transform = `translate3d(0,0,0) rotate(${Math.random() * 40 - 20}deg)`;
    }

    bg.appendChild(item);
  }

  if (!reducedMotion) {
    // Pause all animation work while tab is hidden.
    document.addEventListener("visibilitychange", () => {
      const playState = document.hidden ? "paused" : "running";
      const items = bg.querySelectorAll(".float-item");
      items.forEach((item) => {
        item.style.animationPlayState = playState;
      });
    });
  }

  // FUTURE: allow seasonal floating motifs once brand campaigns are introduced.
}

wireOrderButtons();
mountAnimatedBackground();
