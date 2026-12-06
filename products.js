const TELEGRAM_URL = "https://t.me/enkuneshjewellery";

const PRODUCTS = [
  {
    id: "traditional-package",
    name: "Traditional Gift Package",
    category: "Gift boxes",
    price: 2000,
    description:
      "A woven lidded basket filled with pieces we love: cowrie earrings, a black and gold scrunchie, a painted wooden keychain, and a slim gold bangle. Our first traditional package, with more to come.",
    images: [
      {
        src: "./assets/products/traditional-package-1.jpg",
        alt: "Closed purple and cream woven basket with a tall lid on striped cloth",
      },
      {
        src: "./assets/products/traditional-package-2.jpg",
        alt: "Open basket holding a patterned scrunchie, cowrie earrings, a gold bangle, and a painted wooden keychain beside a red candle",
      },
      {
        src: "./assets/products/traditional-package-3.jpg",
        alt: "Open woven basket of traditional accessories arranged on cream cloth",
      },
    ],
  },
  {
    id: "happiness-box",
    name: "A Little Box of Happiness",
    category: "Gift boxes",
    price: 4000,
    description:
      "A teddy, a few beauty essentials, a hair claw, a beaded bracelet, and a velvet scrunchie, packed in one brown box. A ready surprise for someone you care about.",
    images: [
      {
        src: "./assets/products/happiness-box.jpg",
        alt: "Open brown gift box with a teddy bear, lip tint, pencils, a claw clip, a beaded bracelet, and a velvet scrunchie",
      },
    ],
  },
  {
    id: "pink-box",
    name: "Pink Box of Happiness",
    category: "Gift boxes",
    price: 5000,
    description:
      "A pink box of small comforts: a teddy, a compact umbrella, lip care, a bow bracelet, a flower claw, and a satin scrunchie. Put together to make someone feel looked after.",
    images: [
      {
        src: "./assets/products/pink-box.jpg",
        alt: "Open pink gift box with a teddy, a folded umbrella, lip balm, a perfume bottle, a bow bracelet, a flower clip, and a satin scrunchie",
      },
    ],
  },
  {
    id: "flower-keychains",
    name: "Crochet Flower Keychains",
    category: "Accessories",
    price: 150,
    priceSuffix: "each",
    description:
      "Handmade crochet flowers on a metal clasp, in cream, rust, wine, and blush. Clip one to a bag or a set of keys, or give it as a small hello.",
    images: [
      {
        src: "./assets/products/flower-keychains.jpg",
        alt: "Four crochet flower keychains in mustard, cream, burgundy, and pink on a soft white cloth",
      },
    ],
  },
  {
    id: "scrunchies",
    name: "Traditional Scrunchies",
    category: "Accessories",
    price: 200,
    description:
      "Black and gold geometric cloth, sewn into a scrunchie you can wear every day. A small way to carry a traditional pattern.",
    images: [
      {
        src: "./assets/products/scrunchies.jpg",
        alt: "Two black and gold geometric scrunchies resting on cream linen",
      },
    ],
  },
  {
    id: "cowrie-earrings",
    name: "Cowrie Shell Earrings",
    category: "Accessories",
    price: 400,
    description:
      "Golden cowrie shells on fine hooks, with tiny beads and flower charms. Light on the ear, and easy to wear with almost anything.",
    images: [
      {
        src: "./assets/products/cowrie-earrings.jpg",
        alt: "Three pairs of gold cowrie shell earrings arranged on a round woven mat",
      },
    ],
  },
  {
    id: "wooden-miniatures",
    name: "Wooden Miniature Keychains",
    category: "Traditional pieces",
    price: 600,
    description:
      "Small carved wooden charms, painted in red, black, and cream and finished with a ring of beads. A little piece of tradition to carry with you.",
    images: [
      {
        src: "./assets/products/wooden-miniatures.jpg",
        alt: "Three painted wooden keychains in red, black, and cream with colorful bead bands",
      },
    ],
  },
  {
    id: "mini-dolls",
    name: "Handmade Mini Dolls",
    category: "Traditional pieces",
    price: 400,
    description:
      "Soft dolls stitched by hand, each with a different outfit and a face of its own. Made to be gifted, collected, or set somewhere they can be seen.",
    images: [
      {
        src: "./assets/products/mini-dolls.jpg",
        alt: "Three handmade mini dolls in yellow and black, burgundy with a blue hat, and grey with a striped hat",
      },
    ],
  },
  {
    id: "keepsakes",
    name: "Jebena, Comb, and Horn Keepsakes",
    category: "Traditional pieces",
    price: null,
    description:
      "A wooden jebena, a painted traditional comb, and horn keychains cut with animal motifs. Made to be given, or kept close as a reminder of home.",
    images: [
      {
        src: "./assets/products/keepsakes.jpg",
        alt: "A wooden Ethiopian jebena, a painted wooden comb, and horn keychains with animal designs on a woven mat",
      },
    ],
  },
];
