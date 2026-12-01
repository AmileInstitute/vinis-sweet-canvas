export const site = {
  name: "Vini’s Sweet Canvas",
  shortName: "Vini’s",
  tagline: "Eggless Temptations",
  description:
    "Fresh cream, 100% eggless celebration cakes, handcrafted to order by a self-taught, HSE-notified home baker in Dublin & Co. Meath.",
  location: "Dublin & Co. Meath, Ireland",
  whatsappNumber: "353894221414",
  whatsappDisplay: "+353 89 422 1414",
  instagramHandle: "vinis_eggless_temptations",
  instagramUrl: "https://www.instagram.com/vinis_eggless_temptations/",
  facebookName: "Vini’s Eggless Temptations",
  facebookUrl: "https://www.facebook.com/profile.php?id=100090677566798",
  url: "https://viniscakestudio.ie",
  /** Free delivery applies to selected areas in these counties. */
  deliveryAreas: "Dublin and Co. Meath",
  collectionPoints: ["Adamstown", "Rathmines", "Navan"],
};

/**
 * Reference photos from the order form go to Cloudinary through an unsigned upload preset.
 * These values are public by design (they ship to the browser); no API secret is used.
 */
export const cloudinary = {
  cloudName: "zxinlpbh",
  uploadPreset: "ml_default",
  folder: "vini-orders",
};

/** "Adamstown, Rathmines or Navan" */
const cp = site.collectionPoints;
export const collectionPointsText =
  cp.length > 1 ? `${cp.slice(0, -1).join(", ")} or ${cp[cp.length - 1]}` : cp[0];

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** The 16 flavours Vini bakes. Every cake design on the site can be made in any of them. */
export const flavourNames = [
  "Vanilla",
  "Oreo",
  "Strawberry",
  "Pineapple",
  "Butterscotch",
  "Ferrero Rocher",
  "Nutella",
  "Chocolate",
  "Black Forest",
  "White Forest",
  "Red Velvet",
  "Lotus Biscoff",
  "Fresh Cream & Berries",
  "Mango",
  "Rasmalai",
  "Gulab Jamun",
] as const;

export type Flavour = (typeof flavourNames)[number];

export const FLAVOUR_COUNT = flavourNames.length;

/** Shown wherever a design is picked: the design and the flavour are chosen separately. */
export const anyFlavourNote = `Every design can be made in any of our ${FLAVOUR_COUNT} flavours.`;

export type CategoryId = "classic" | "fruity" | "chocolate" | "fusion";

export const categories: { id: CategoryId; label: string; blurb: string }[] = [
  { id: "classic", label: "Timeless Classics", blurb: "The fresh cream favourites, done beautifully" },
  { id: "fruity", label: "Fresh & Fruity", blurb: "Light, juicy and full of real fruit" },
  { id: "chocolate", label: "Chocolate & Cookies", blurb: "Rich, glossy and deeply indulgent" },
  { id: "fusion", label: "Indian Fusion", blurb: "Mithai-inspired flavours, made into cake" },
];

/** Card background tints — rotated so the grid feels curated, like a palette. */
export type Tint = "blush" | "rose" | "sage" | "butter" | "cocoa" | "cream";

export type Product = {
  id: string;
  name: string;
  /** The flavour this design is shown in. It can still be ordered in any of the 16. */
  flavour: Flavour;
  description: string;
  image: string;
  category: CategoryId;
  tint: Tint;
  badge?: string;
};

/** One cake per flavour, in the client's own order. Photos are Vini's real cakes from Instagram. */
export const products: Product[] = [
  {
    id: "vanilla",
    name: "Vanilla",
    flavour: "Vanilla",
    description: "Soft vanilla sponge layered with light, fresh whipped cream",
    image: "/images/cakes/vanilla.webp",
    category: "classic",
    tint: "cream",
  },
  {
    id: "oreo",
    name: "Oreo",
    flavour: "Oreo",
    description: "Chocolate sponge, cookies & cream filling and crushed Oreo",
    image: "/images/cakes/oreo.webp",
    category: "chocolate",
    tint: "cocoa",
  },
  {
    id: "strawberry",
    name: "Strawberry",
    flavour: "Strawberry",
    description: "Vanilla sponge with strawberry cream and fresh strawberries",
    image: "/images/cakes/strawberry.webp",
    category: "fruity",
    tint: "rose",
  },
  {
    id: "pineapple",
    name: "Pineapple",
    flavour: "Pineapple",
    description: "Pineapple-soaked sponge, fresh cream and juicy pineapple",
    image: "/images/cakes/pineapple.webp",
    category: "fruity",
    tint: "butter",
  },
  {
    id: "butterscotch",
    name: "Butterscotch",
    flavour: "Butterscotch",
    description: "Butterscotch cream, caramel sauce and crunchy praline",
    image: "/images/cakes/butterscotch.webp",
    category: "classic",
    tint: "butter",
  },
  {
    id: "ferrero-rocher",
    name: "Ferrero Rocher",
    flavour: "Ferrero Rocher",
    description: "Chocolate hazelnut cream, crunchy wafer and Ferrero Rocher",
    image: "/images/cakes/ferrero-rocher.webp",
    category: "chocolate",
    tint: "cocoa",
  },
  {
    id: "nutella",
    name: "Nutella",
    flavour: "Nutella",
    description: "Chocolate sponge layered with smooth Nutella cream",
    image: "/images/cakes/nutella.webp",
    category: "chocolate",
    tint: "cream",
  },
  {
    id: "chocolate",
    name: "Chocolate",
    flavour: "Chocolate",
    description: "Rich chocolate sponge, silky chocolate cream and ganache",
    image: "/images/cakes/chocolate.webp",
    category: "chocolate",
    tint: "blush",
  },
  {
    id: "black-forest",
    name: "Black Forest",
    flavour: "Black Forest",
    description: "Chocolate sponge, whipped cream, cherries and dark chocolate",
    image: "/images/cakes/black-forest.webp",
    category: "classic",
    tint: "blush",
  },
  {
    id: "white-forest",
    name: "White Forest",
    flavour: "White Forest",
    description: "Vanilla sponge, fresh cream, cherries and white chocolate",
    image: "/images/cakes/white-forest.webp",
    category: "classic",
    tint: "sage",
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    flavour: "Red Velvet",
    description: "Velvety red cocoa sponge, fresh cream and red velvet crumb",
    image: "/images/cakes/red-velvet.webp",
    category: "classic",
    tint: "rose",
    badge: "Most loved",
  },
  {
    id: "lotus-biscoff",
    name: "Lotus Biscoff",
    flavour: "Lotus Biscoff",
    description: "Biscoff cookie butter cream, caramel drip and Lotus biscuits",
    image: "/images/cakes/lotus-biscoff.webp",
    category: "chocolate",
    tint: "butter",
  },
  {
    id: "fresh-cream-berries",
    name: "Fresh Cream & Berries",
    flavour: "Fresh Cream & Berries",
    description: "Light sponge, fresh cream and a crown of mixed berries",
    image: "/images/cakes/fresh-cream-berries.webp",
    category: "fruity",
    tint: "blush",
  },
  {
    id: "mango",
    name: "Mango",
    flavour: "Mango",
    description: "Mango cream, fresh mango pieces and a glossy mango glaze",
    image: "/images/cakes/mango.webp",
    category: "fruity",
    tint: "butter",
  },
  {
    id: "rasmalai",
    name: "Rasmalai",
    flavour: "Rasmalai",
    description: "Saffron & cardamom cream, rasmalai, pistachios and rose",
    image: "/images/cakes/rasmalai.webp",
    category: "fusion",
    tint: "sage",
    badge: "Signature",
  },
  {
    id: "gulab-jamun",
    name: "Gulab Jamun",
    flavour: "Gulab Jamun",
    description: "Cardamom cream with soft, syrupy gulab jamun",
    image: "/images/cakes/gulab-jamun.webp",
    category: "fusion",
    tint: "rose",
  },
];

export const heroProducts = [
  { id: "red-velvet", note: "Our most-loved fresh cream cake" },
  { id: "rasmalai", note: "Mithai-inspired, saffron & pistachio" },
  { id: "ferrero-rocher", note: "Hazelnut, chocolate & crunch" },
].map(({ id, note }) => {
  const p = products.find((x) => x.id === id)!;
  return { id, name: p.name, note, image: p.image };
});

/* ---------- Order form options ---------- */
/** Cake sizes by weight, with a rough guide to how many it serves. */
export const sizeOptions = [
  { id: "0.5 kg", hint: "4–6 people" },
  { id: "1 kg", hint: "8–10 people" },
  { id: "1.5 kg", hint: "12–15 people" },
  { id: "2 kg", hint: "16–20 people" },
  { id: "3 kg", hint: "25–30 people" },
  { id: "4 kg+", hint: "30+ people" },
];
export const occasions = ["Birthday", "Anniversary", "Wedding", "Baby shower", "Festival", "Corporate", "Other"];
export const tierOptions = ["1 tier", "2 tiers", "3 tiers"];
export const flavours = ["Help me choose", ...flavourNames];
export const timeSlots = [
  { id: "Morning", hint: "10am – 12pm" },
  { id: "Afternoon", hint: "12pm – 4pm" },
  { id: "Evening", hint: "4pm – 7pm" },
];

export const faqs = [
  {
    q: "Are all of your cakes completely eggless?",
    a: "Yes — every single bake is 100% eggless. We also use fresh dairy cream rather than artificial toppings, so the cakes stay light and not overly sweet.",
  },
  {
    q: "How far in advance should I order?",
    a: "We recommend 3–5 days for regular cakes and at least 2 weeks for tiered or heavily customised designs. Last-minute? Message us on WhatsApp and we’ll always try our best.",
  },
  {
    q: "Do you deliver, or is it collection only?",
    a: `Both. We offer free delivery to selected areas across ${site.deliveryAreas}, or you can collect from ${collectionPointsText}. A full Eircode is needed for every delivery. See our [Delivery & Collection Policy](/delivery-and-collection).`,
  },
  {
    q: "How do I confirm my order?",
    a: "Once we’ve agreed your cake details and quote, your order is confirmed as soon as full payment is received. Until then, your date isn’t reserved.",
  },
  {
    q: "What if I need to change or cancel my order?",
    a: "Let us know at least 72 hours before your delivery or collection time. Cancellations made within 72 hours are non-refundable, as preparation has usually begun. Full details are in our [Refund & Cancellation Policy](/refund-policy).",
  },
  {
    q: "Can you recreate a design I found online?",
    a: "Absolutely. Send us your inspiration photo, the size you need (in kg) and your preferred flavour, and we’ll suggest the best way to bring it to life — with our own handcrafted touch.",
  },
  {
    q: "Is your kitchen registered?",
    a: "Yes, we are HSE notified and follow strict food safety and hygiene standards. Please tell us about any allergies when ordering, as our kitchen handles milk, gluten, nuts and soya. See our [Allergen Information](/allergen-information).",
  },
  {
    q: "How should I store a fresh cream cake?",
    a: "Keep it refrigerated and take it out about 20–30 minutes before serving. Fresh cream cakes are best enjoyed within 2–3 days.",
  },
];

export const reviews = [
  {
    quote:
      "The rasmalai cake was the star of my mum’s 60th. Nobody could believe it was eggless — so light and not too sweet.",
    name: "Priya S.",
    place: "Navan",
  },
  {
    quote:
      "Ordered a Raspberry Cloud for my daughter’s birthday. It looked exactly like the picture and tasted even better!",
    name: "Aoife M.",
    place: "Dublin 15",
  },
  {
    quote:
      "Beautiful finish, super responsive on WhatsApp and delivered right on time. Our new go-to cake person.",
    name: "Rahul & Neha",
    place: "Ashbourne",
  },
];
