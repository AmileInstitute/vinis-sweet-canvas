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
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export type CategoryId = "celebration" | "fusion" | "chocolate" | "treats";

export const categories: { id: CategoryId; label: string; blurb: string }[] = [
  { id: "celebration", label: "Celebration", blurb: "Fresh cream classics for birthdays & big days" },
  { id: "fusion", label: "Indian Fusion", blurb: "Mithai-inspired flavours, made into cake" },
  { id: "chocolate", label: "Chocolate & Caramel", blurb: "Rich, glossy and deeply indulgent" },
  { id: "treats", label: "Cupcakes & Bento", blurb: "Little treats, big smiles" },
];

/** Card background tints — rotated so the grid feels curated, like a palette. */
export type Tint = "blush" | "rose" | "sage" | "butter" | "cocoa" | "cream";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  unit?: string;
  image: string;
  category: CategoryId;
  tint: Tint;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "raspberry-cloud",
    name: "Raspberry Cloud",
    description: "Vanilla sponge, raspberry cream & fresh berries",
    price: 45,
    image: "/images/products/raspberry-cream.png",
    category: "celebration",
    tint: "blush",
    badge: "Bestseller",
  },
  {
    id: "strawberry-cream",
    name: "Strawberry Fresh Cream",
    description: "Light-as-air sponge with whipped cream & strawberries",
    price: 40,
    image: "/images/products/strawberry-cream.png",
    category: "celebration",
    tint: "rose",
  },
  {
    id: "mango-delight",
    name: "Mango Delight",
    description: "Alphonso mango cream, glaze & fresh mango",
    price: 42,
    image: "/images/products/mango-delight.png",
    category: "celebration",
    tint: "butter",
  },
  {
    id: "red-velvet",
    name: "Red Velvet",
    description: "Velvety cocoa sponge layered with cream cheese frosting",
    price: 45,
    image: "/images/products/red-velvet.png",
    category: "celebration",
    tint: "cream",
  },
  {
    id: "celebration-tier",
    name: "Two-Tier Blossom",
    description: "Ivory fresh cream tiers with a cascade of roses",
    price: 120,
    image: "/images/products/celebration-tier.png",
    category: "celebration",
    tint: "sage",
    badge: "Made to order",
  },
  {
    id: "rasmalai",
    name: "Rasmalai Cake",
    description: "Saffron cream, rasmalai, pistachio & rose",
    price: 48,
    image: "/images/products/rasmalai-cake.png",
    category: "fusion",
    tint: "butter",
    badge: "Signature",
  },
  {
    id: "pistachio-rose",
    name: "Pistachio Rose",
    description: "Pistachio cream, rose petals & a crunchy nut crown",
    price: 48,
    image: "/images/products/pistachio-rose.png",
    category: "fusion",
    tint: "sage",
  },
  {
    id: "gulab-jamun",
    name: "Gulab Jamun Cake",
    description: "Cardamom cream, warm gulab jamun & silver leaf",
    price: 48,
    image: "/images/products/gulab-jamun-cake.png",
    category: "fusion",
    tint: "rose",
  },
  {
    id: "chocolate-truffle",
    name: "Belgian Chocolate Truffle",
    description: "Dark chocolate sponge, ganache drip & gold leaf",
    price: 45,
    image: "/images/products/chocolate-truffle.png",
    category: "chocolate",
    tint: "cocoa",
    badge: "Bestseller",
  },
  {
    id: "black-forest",
    name: "Black Forest",
    description: "Chocolate sponge, whipped cream & glossy cherries",
    price: 40,
    image: "/images/products/black-forest.png",
    category: "chocolate",
    tint: "blush",
  },
  {
    id: "biscoff",
    name: "Biscoff Caramel",
    description: "Cookie butter cream, caramel drip & biscuit crumb",
    price: 46,
    image: "/images/products/biscoff-cake.png",
    category: "chocolate",
    tint: "butter",
  },
  {
    id: "hazelnut",
    name: "Hazelnut Praline",
    description: "Milk chocolate cream, roasted hazelnuts & pralines",
    price: 48,
    image: "/images/products/hazelnut-rocher.png",
    category: "chocolate",
    tint: "cream",
  },
  {
    id: "cupcakes",
    name: "Cupcake Box",
    description: "Six cupcakes in your choice of three flavours",
    price: 18,
    unit: "box of 6",
    image: "/images/products/cupcakes-trio.png",
    category: "treats",
    tint: "rose",
  },
  {
    id: "bento",
    name: "Bento Cake",
    description: "A little cake for one (or two), piped with love",
    price: 22,
    image: "/images/products/bento-cake.png",
    category: "treats",
    tint: "blush",
    badge: "New",
  },
];

export const heroProducts = [
  {
    id: "raspberry-cloud",
    name: "Raspberry Cloud",
    note: "Our bestselling fresh cream cake",
    price: 45,
    image: "/images/products/raspberry-cream.png",
  },
  {
    id: "chocolate-truffle",
    name: "Belgian Chocolate Truffle",
    note: "Glossy ganache, gold-leaf finish",
    price: 45,
    image: "/images/products/chocolate-truffle.png",
  },
  {
    id: "pistachio-rose",
    name: "Pistachio Rose",
    note: "Delicate, floral & nutty",
    price: 48,
    image: "/images/products/pistachio-rose.png",
  },
];

/* ---------- Order form options ---------- */
export const servingOptions = ["4–6", "8–10", "12–16", "20–30", "30+"];
export const occasions = ["Birthday", "Anniversary", "Wedding", "Baby shower", "Festival", "Corporate", "Other"];
export const tierOptions = ["1 tier", "2 tiers", "3 tiers"];
export const budgets = ["Under €50", "€50–80", "€80–120", "€120+", "Not sure"];
export const flavours = [
  "Help me choose",
  "Vanilla & raspberry",
  "Strawberry fresh cream",
  "Mango",
  "Red velvet",
  "Rasmalai",
  "Pistachio rose",
  "Gulab jamun",
  "Belgian chocolate",
  "Black forest",
  "Biscoff caramel",
  "Hazelnut praline",
];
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
    a: "Collection is available in Co. Meath, and we deliver across Dublin and Co. Meath for a small fee depending on the distance. Delivery is free on orders over €60 in our local area.",
  },
  {
    q: "Can you recreate a design I found online?",
    a: "Absolutely. Send us your inspiration photo, the number of servings and your preferred flavour, and we’ll suggest the best way to bring it to life — with our own handcrafted touch.",
  },
  {
    q: "Is your kitchen registered?",
    a: "Yes, we are HSE notified and follow strict food safety and hygiene standards. Please tell us about any allergies when ordering — our kitchen does handle nuts, dairy and gluten.",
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
