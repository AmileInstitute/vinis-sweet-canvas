import { collectionPointsText, site, timeSlots } from "./site";

/**
 * Customer policy pages. Every policy uses the same shape so the pages render
 * through one template (components/policy/PolicyPage.tsx) and stay consistent.
 *
 * Inline formatting inside any text: **bold** and [link text](/path).
 */

export const policiesUpdated = { iso: "2026-12-01", label: "1 December 2026" };

export type Block =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] }
  | { type: "note"; text: string }
  | { type: "cards"; items: { label: string; title: string; text: string; tone: "good" | "bad" }[] }
  | { type: "tags"; items: string[]; icon?: "pin" }
  | { type: "table"; head: [string, string]; rows: [string, string][] };

export type PolicySection = { id: string; title: string; blocks: Block[] };

export type PolicySlug =
  | "refund-policy"
  | "delivery-and-collection"
  | "allergen-information"
  | "terms-and-conditions"
  | "privacy-policy";

export type Policy = {
  slug: PolicySlug;
  title: string;
  /** Short label for links, cards and the footer. */
  label: string;
  /** Meta description and card summary. */
  description: string;
  intro: string;
  highlights: string[];
  sections: PolicySection[];
  closing?: string;
};

const slotsText = (() => {
  const s = timeSlots.map((t) => `${t.id.toLowerCase()} (${t.hint.replace(/\s–\s/g, "–")})`);
  return `${s.slice(0, -1).join(", ")} or ${s[s.length - 1]}`;
})();

/* ------------------------------------------------------------------ */
/* Refund & Cancellation                                              */
/* ------------------------------------------------------------------ */

const refund: Policy = {
  slug: "refund-policy",
  title: "Refund & Cancellation Policy",
  label: "Refunds & Cancellations",
  description:
    "How cancellations, changes and refunds work for our made-to-order eggless cakes, including our 72-hour cancellation window.",
  intro:
    "Every cake we make is freshly baked and handcrafted especially for your order. Because our cakes are made to order, perishable and often personalised, we follow the policy below. We’ve kept it clear and simple, so it’s fair to you and to our small business.",
  highlights: [
    "Your order is confirmed once **full payment** has been received.",
    "Cancel **72 hours or more** before your delivery or collection time for a refund, less any costs already incurred.",
    "Cancellations made **less than 72 hours** before are non-refundable.",
    "Report a damaged or incorrect cake **within 2 hours** of receiving it, with clear photos.",
    "Approved refunds are paid to your original payment method within **5–7 working days**.",
  ],
  sections: [
    {
      id: "order-confirmation",
      title: "Order confirmation",
      blocks: [
        {
          type: "p",
          text: "Your order is confirmed only once we have received **full payment in advance**. Until then, your date isn’t reserved and we can’t start planning your cake or buying ingredients for it.",
        },
        {
          type: "p",
          text: "Once payment is received, we’ll confirm your order on WhatsApp with the design, flavour, size, date and delivery or collection details. Please check this carefully and tell us straight away if anything needs correcting.",
        },
      ],
    },
    {
      id: "cancellations",
      title: "Cancelling your order",
      blocks: [
        {
          type: "p",
          text: "We understand that plans can change. How we handle a cancellation depends on how much notice you give before your scheduled delivery or collection time.",
        },
        {
          type: "cards",
          items: [
            {
              label: "72 hours or more before",
              title: "Eligible for a refund",
              text: "You’ll receive a refund of your payment, less any costs we have already incurred for your order.",
              tone: "good",
            },
            {
              label: "Less than 72 hours before",
              title: "Non-refundable",
              text: "By this stage, ingredients have usually been bought and preparation of your cake may already have begun.",
              tone: "bad",
            },
          ],
        },
        {
          type: "p",
          text: "Costs already incurred can include items bought specifically for your cake, such as custom toppers, printed images, specialist decorations or ingredients. We’ll always tell you what has been deducted before we process your refund.",
        },
        {
          type: "p",
          text: "To cancel, message us on WhatsApp with your name and order date. Your cancellation takes effect from the time we receive your message.",
        },
      ],
    },
    {
      id: "non-refundable",
      title: "When refunds don’t apply",
      blocks: [
        {
          type: "p",
          text: "As our cakes are freshly prepared and perishable, we can’t accept returns. We’re also unable to offer a refund for:",
        },
        {
          type: "list",
          items: [
            "**Change of mind** once your cake is being prepared or has been handed over.",
            "**Incorrect order details** provided by you, such as the wrong date, time, address, Eircode, name or message.",
            "**Failure to collect** your order at the agreed time, or nobody being available to receive a delivery.",
          ],
        },
      ],
    },
    {
      id: "damaged-or-incorrect",
      title: "Damaged or incorrect orders",
      blocks: [
        {
          type: "p",
          text: "Your satisfaction matters to us. If your cake arrives damaged, incorrect or not as agreed, please tell us as soon as possible so we can put it right.",
        },
        {
          type: "steps",
          items: [
            "Contact us on WhatsApp **within 2 hours** of receiving your cake.",
            "Send clear photos showing the issue, with your name and order date.",
            "Where possible, keep the cake and its box until we’ve reviewed your concern.",
            "We’ll review it promptly and offer a fair resolution, which may include a replacement or a refund.",
          ],
        },
        {
          type: "note",
          text: "Every cake is made by hand, so small variations in colour, piping and decoration from a reference photo are natural and aren’t considered a fault.",
        },
      ],
    },
    {
      id: "changes",
      title: "Changing your order",
      blocks: [
        {
          type: "p",
          text: "If you’d like to change the design, flavour, size, date or delivery details of your order, please ask us **at least 72 hours** before your scheduled delivery or collection time.",
        },
        {
          type: "p",
          text: "Changes are subject to availability and may involve an additional charge, for example if you choose a larger size or a more detailed design. We’ll confirm any extra cost before we make the change.",
        },
      ],
    },
    {
      id: "handover",
      title: "Delivery, collection & handover",
      blocks: [
        {
          type: "p",
          text: "Please check your cake when it’s handed over. Once it has been handed over in good condition to you, or to someone collecting or receiving it on your behalf, we can’t be responsible for damage caused afterwards by transport, handling or storage.",
        },
        {
          type: "p",
          text: "Our [Delivery & Collection Policy](/delivery-and-collection) has tips on carrying and storing your cake safely.",
        },
      ],
    },
    {
      id: "refund-processing",
      title: "How refunds are processed",
      blocks: [
        {
          type: "p",
          text: "If a refund is approved, we’ll process it to your original payment method within **5–7 working days** and let you know on WhatsApp when it has been sent. Depending on your bank, it may take a little longer to appear in your account.",
        },
      ],
    },
    {
      id: "statutory-rights",
      title: "Your statutory rights",
      blocks: [
        {
          type: "p",
          text: "Under Irish and EU consumer law, the usual 14-day cooling-off period for distance purchases doesn’t apply to goods that are made to your specifications, clearly personalised, or likely to spoil quickly. Made-to-order fresh cream cakes fall within these exceptions, which is why the cancellation terms above apply instead.",
        },
        {
          type: "p",
          text: "Nothing in this policy affects your statutory rights as a consumer, including your rights if a cake is faulty or not as described.",
        },
      ],
    },
  ],
  closing:
    "Thank you for supporting our small business and for choosing us to be part of your special celebrations.",
};

/* ------------------------------------------------------------------ */
/* Delivery & Collection                                              */
/* ------------------------------------------------------------------ */

const delivery: Policy = {
  slug: "delivery-and-collection",
  title: "Delivery & Collection Policy",
  label: "Delivery & Collection",
  description: `Free delivery to selected areas across ${site.deliveryAreas}, collection from ${collectionPointsText}, and how to carry and store your cake.`,
  intro:
    "Whether we bring your cake to your door or you collect it yourself, here’s everything you need to know to get it to the table looking just as it should.",
  highlights: [
    `**Free delivery** to selected areas across ${site.deliveryAreas}.`,
    `**Collection points** in ${collectionPointsText}.`,
    "A full, correct **Eircode** is required for every delivery.",
    "Please check your cake at handover. After that, it’s in your care.",
    "Keep fresh cream cakes **refrigerated** and enjoy them within 2–3 days.",
  ],
  sections: [
    {
      id: "your-options",
      title: "Your options",
      blocks: [
        {
          type: "p",
          text: "When you order, you can choose delivery or collection. We’ll confirm the date, time window and exact details when we confirm your order.",
        },
      ],
    },
    {
      id: "delivery",
      title: "Delivery",
      blocks: [
        {
          type: "p",
          text: `We offer **free delivery to selected areas across ${site.deliveryAreas}**. When you enquire, we’ll confirm whether your address is in our delivery area. If you’re just outside it, ask us anyway and we’ll let you know what we can do.`,
        },
        {
          type: "list",
          items: [
            "**Eircode required.** Every delivery order needs a full address and a correct Eircode, so we can find you easily and arrive on time.",
            `**Time windows.** Choose a preferred window when you order: ${slotsText}. We’ll confirm your delivery window with your order.`,
            "**Someone needs to be there.** Fresh cream cakes can’t be left unattended, so please make sure someone is available to receive the cake at the agreed address.",
            "**Venues.** Delivering to a hall, restaurant or hotel? Give us the venue’s contact details and any access instructions, and check that the venue can keep the cake refrigerated.",
          ],
        },
        {
          type: "note",
          text: "If we can’t deliver because nobody is available, or the address or Eircode is incorrect, we’ll try to contact you to arrange an alternative. Missed deliveries aren’t eligible for a refund. See our [Refund & Cancellation Policy](/refund-policy#non-refundable).",
        },
      ],
    },
    {
      id: "collection",
      title: "Collection",
      blocks: [
        { type: "p", text: "You can collect your order from one of our collection points:" },
        { type: "tags", items: site.collectionPoints, icon: "pin" },
        {
          type: "list",
          items: [
            "We’ll share the exact collection address and time when we confirm your order.",
            "Please arrive on time. Fresh cream cakes need to stay refrigerated, so we can’t hold orders for long after the agreed time.",
            "If someone else is collecting for you, let us know their name in advance.",
            "Orders that aren’t collected aren’t eligible for a refund.",
          ],
        },
      ],
    },
    {
      id: "handover",
      title: "Checking your cake at handover",
      blocks: [
        {
          type: "p",
          text: "Please take a moment to check your cake when you receive it. Once it has been handed over in good condition to you, or to someone receiving it on your behalf, responsibility for the cake passes to you. We can’t be responsible for damage caused afterwards by transport, handling or storage.",
        },
        {
          type: "p",
          text: "If something isn’t right, tell us straight away. Our [Refund & Cancellation Policy](/refund-policy#damaged-or-incorrect) explains how to report a problem within 2 hours.",
        },
      ],
    },
    {
      id: "transporting",
      title: "Carrying your cake safely",
      blocks: [
        {
          type: "p",
          text: "Fresh cream is delicate and softens quickly in the warmth. If you’re collecting, these simple steps will get your cake home safely:",
        },
        {
          type: "list",
          items: [
            "Place the box on a flat, level surface, such as the boot or the passenger footwell. Never on a seat or on your lap.",
            "Keep the car cool, with the air conditioning on in warm weather and the cake out of direct sunlight.",
            "Drive gently, especially around corners, over speed bumps and when braking.",
            "Carry the box from underneath with both hands, keeping it level.",
            "Go straight to your destination and put the cake in the fridge as soon as you arrive.",
          ],
        },
      ],
    },
    {
      id: "storing-and-serving",
      title: "Storing and serving",
      blocks: [
        {
          type: "list",
          items: [
            "Keep your cake refrigerated, in its box, until you’re ready to serve.",
            "Take it out about 20–30 minutes before serving for the best flavour and texture.",
            "Fresh cream cakes are best enjoyed within 2–3 days. Keep any leftovers covered in the fridge.",
            "Remove all non-edible decorations, such as toppers, sticks, wires, ribbons, dowels and fresh flowers, before cutting and serving.",
          ],
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Allergen Information                                               */
/* ------------------------------------------------------------------ */

const allergens: Policy = {
  slug: "allergen-information",
  title: "Allergen Information",
  label: "Allergen Information",
  description:
    "Our cakes are 100% eggless, but they contain milk and gluten and are made in a kitchen that handles nuts and soya. Please read before ordering.",
  intro:
    "All our cakes are 100% eggless. They do contain other allergens, so please read this page and tell us about any allergies or dietary needs before you order.",
  highlights: [
    "Every cake we make is **100% eggless**.",
    "Our cakes contain **milk** (fresh dairy cream) and **gluten** (wheat flour).",
    "Some flavours contain **nuts** or **soya**, and our kitchen handles both.",
    "Tell us about any allergy **before you order**, and we’ll confirm the ingredients for your cake in writing.",
    "We can’t guarantee that any cake is free from traces of allergens.",
  ],
  sections: [
    {
      id: "eggless",
      title: "100% eggless",
      blocks: [
        {
          type: "p",
          text: "Every cake we make is completely eggless. Please note that eggless doesn’t mean vegan or dairy-free: our cakes are made with fresh dairy cream and other milk-based ingredients.",
        },
      ],
    },
    {
      id: "what-our-cakes-contain",
      title: "What our cakes contain",
      blocks: [
        {
          type: "p",
          text: "The ingredients in each cake depend on the flavour and decorations you choose. As a general guide:",
        },
        {
          type: "list",
          items: [
            "**Milk:** all of our cakes contain dairy, including fresh cream.",
            "**Cereals containing gluten:** our sponges are made with wheat flour.",
            "**Nuts:** some flavours contain nuts, such as hazelnuts in our Ferrero Rocher and Nutella cakes and pistachios in our Rasmalai cake.",
            "**Soya:** some ingredients, such as the chocolate spreads and biscuits used in our Nutella, Oreo and Lotus Biscoff cakes, contain soya.",
          ],
        },
        {
          type: "note",
          text: "Decorations such as sprinkles, chocolates, biscuits, colourings and toppers can contain other allergens. We’ll confirm the full allergen information for your cake on request.",
        },
      ],
    },
    {
      id: "our-kitchen",
      title: "Our kitchen and cross-contamination",
      blocks: [
        {
          type: "p",
          text: "Our cakes are made in an HSE-notified home kitchen where milk, gluten, nuts and soya are handled every day. We follow careful hygiene and food safety practices, but we can’t guarantee that any cake is completely free from traces of these allergens.",
        },
        {
          type: "p",
          text: "If you or a guest has a severe allergy, please speak to us before ordering. Sometimes we may not be able to make a cake that’s safe for you, and if so we’ll always tell you honestly.",
        },
      ],
    },
    {
      id: "fourteen-allergens",
      title: "The 14 major allergens",
      blocks: [
        {
          type: "p",
          text: "EU and Irish food law identifies 14 major allergens. If you need to avoid any of them, tell us when you order and we’ll confirm whether they’re present in your cake.",
        },
        {
          type: "tags",
          items: [
            "Cereals containing gluten",
            "Crustaceans",
            "Eggs",
            "Fish",
            "Peanuts",
            "Soya",
            "Milk",
            "Tree nuts",
            "Celery",
            "Mustard",
            "Sesame",
            "Sulphites",
            "Lupin",
            "Molluscs",
          ],
        },
      ],
    },
    {
      id: "telling-us",
      title: "Telling us about allergies",
      blocks: [
        {
          type: "steps",
          items: [
            "Mention every allergy or dietary requirement in your enquiry, for everyone who’ll be eating the cake.",
            "We’ll tell you in writing which allergens your chosen flavour and decorations contain.",
            "Check these details before you pay, and ask us if anything is unclear.",
            "Share the allergen information with your guests, especially children and anyone with an allergy.",
          ],
        },
      ],
    },
    {
      id: "decorations",
      title: "Non-edible decorations",
      blocks: [
        {
          type: "p",
          text: "Some cakes include decorations that aren’t edible, such as toppers, sticks, wires, ribbons, dowels, candles and fresh flowers. Please remove them before cutting and serving, and keep them away from young children.",
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Terms & Conditions                                                 */
/* ------------------------------------------------------------------ */

const terms: Policy = {
  slug: "terms-and-conditions",
  title: "Terms & Conditions",
  label: "Terms & Conditions",
  description: `The terms that apply when you order a cake from ${site.name}, covering quotes, payment, designs, allergens, delivery and our responsibilities.`,
  intro:
    "These terms explain how ordering works and what you can expect from us. By placing an order, you agree to them, so please take a few minutes to read them. If anything is unclear, just ask.",
  highlights: [
    "Every cake is made to order and **quoted individually**.",
    "Your order is confirmed once **full payment** is received.",
    "Handmade cakes can **vary slightly** from reference photos.",
    "Tell us about any **allergies** before you order.",
    "Our Refund & Cancellation and Delivery & Collection policies form part of these terms.",
  ],
  sections: [
    {
      id: "about-us",
      title: "About us",
      blocks: [
        {
          type: "p",
          text: `${site.name} (“we”, “us”, “our”) is a home bakery making fresh cream, 100% eggless cakes to order. We bake in an HSE-notified home kitchen and serve customers across ${site.deliveryAreas}, Ireland. You can contact us on WhatsApp at ${site.whatsappDisplay}.`,
        },
        { type: "p", text: "In these terms, “you” means the person placing the order." },
      ],
    },
    {
      id: "placing-an-order",
      title: "Placing an order",
      blocks: [
        {
          type: "list",
          items: [
            "You can enquire through our website, on WhatsApp, Instagram or Facebook. An enquiry isn’t an order until it has been confirmed and paid for.",
            "We’ll reply with the details of your cake and a quote. Please check everything carefully, including the date, time, flavour, size, design, any name or message for the cake, and your delivery or collection details.",
            "You’re responsible for making sure the details you give us are accurate and complete.",
            "We may decline an order, for example if we’re fully booked or can’t make a design to our usual standard.",
          ],
        },
        {
          type: "note",
          text: "**How much notice?** We recommend ordering 3–5 days ahead for most cakes, and at least 2 weeks ahead for tiered or highly customised designs. Popular dates fill up quickly, so earlier is always better.",
        },
      ],
    },
    {
      id: "prices-and-payment",
      title: "Prices and payment",
      blocks: [
        {
          type: "list",
          items: [
            "Because every cake is made to order, we quote each order individually based on its size, flavour and design. The price we confirm in writing is the price you pay.",
            "All prices are in euro (€).",
            "**Full payment is required in advance** to confirm your order. Your date isn’t reserved until payment is received.",
            "Any extra charge, for example for a change you request after confirming, will be agreed with you before it applies.",
          ],
        },
      ],
    },
    {
      id: "designs",
      title: "Designs and inspiration photos",
      blocks: [
        {
          type: "list",
          items: [
            "We’re happy to work from inspiration photos. We’ll recreate the overall look in our own handcrafted style rather than make an exact copy.",
            "Every cake is made by hand, so small variations in colour, shape, piping and decoration are natural and aren’t considered a fault.",
            "Some designs may need to be adapted to suit fresh cream. We’ll discuss any changes with you before you confirm.",
            "If a specific decoration or topper isn’t available, we’ll agree a suitable alternative with you.",
          ],
        },
      ],
    },
    {
      id: "changes-and-cancellations",
      title: "Changes and cancellations",
      blocks: [
        {
          type: "p",
          text: "Changes and cancellations are covered by our [Refund & Cancellation Policy](/refund-policy). In short, please request changes or cancel at least 72 hours before your delivery or collection time. Cancellations made within 72 hours are non-refundable.",
        },
      ],
    },
    {
      id: "allergens",
      title: "Allergens and dietary requirements",
      blocks: [
        {
          type: "p",
          text: "All our cakes are 100% eggless, but they contain milk and gluten and are made in a kitchen that handles nuts and soya. You must tell us about any allergies or dietary requirements before ordering. Please read our [Allergen Information](/allergen-information) for full details.",
        },
        {
          type: "p",
          text: "Please remove all non-edible decorations, such as toppers, sticks, wires, dowels and fresh flowers, before serving.",
        },
      ],
    },
    {
      id: "delivery-and-collection",
      title: "Delivery and collection",
      blocks: [
        {
          type: "p",
          text: "Delivery and collection are covered by our [Delivery & Collection Policy](/delivery-and-collection). Responsibility for your cake passes to you once it has been handed over in good condition to you or to someone receiving it on your behalf.",
        },
      ],
    },
    {
      id: "storage",
      title: "Storage and serving",
      blocks: [
        {
          type: "p",
          text: "Our cakes are made with fresh cream and must be kept refrigerated. They’re best enjoyed within 2–3 days. We can’t be responsible for changes in quality caused by storage, display or handling after handover, such as leaving a cake out of the fridge or in a warm room.",
        },
      ],
    },
    {
      id: "photos",
      title: "Photos of your cake",
      blocks: [
        {
          type: "p",
          text: "We love sharing our work, so we may photograph your cake and post it on our website or social media. We won’t share photos of you or your guests without your permission. If you’d prefer us not to share your cake, or a name or message on it, just tell us when you order.",
        },
      ],
    },
    {
      id: "our-responsibility",
      title: "Our responsibility to you",
      blocks: [
        {
          type: "p",
          text: "If something goes wrong with your order because of our mistake, we’ll work with you to put it right, as set out in our [Refund & Cancellation Policy](/refund-policy). Our total liability for any order is limited to the price you paid for it.",
        },
        {
          type: "p",
          text: "We’re not responsible for delays or failures caused by events outside our reasonable control, such as severe weather, road closures or illness. If this happens, we’ll contact you as soon as possible to rearrange your order or refund you.",
        },
        {
          type: "p",
          text: "Nothing in these terms limits our liability for death or personal injury caused by our negligence, or affects your statutory rights as a consumer.",
        },
      ],
    },
    {
      id: "your-information",
      title: "Your personal information",
      blocks: [
        {
          type: "p",
          text: "We use your details only to take, prepare and deliver your order. Our [Privacy Policy](/privacy-policy) explains how we handle your information.",
        },
      ],
    },
    {
      id: "governing-law",
      title: "Governing law",
      blocks: [
        {
          type: "p",
          text: "These terms are governed by the laws of Ireland, and any disputes will be dealt with by the Irish courts.",
        },
      ],
    },
    {
      id: "changes-to-terms",
      title: "Changes to these terms",
      blocks: [
        {
          type: "p",
          text: "We may update these terms from time to time. The version on our website when you place your order is the one that applies to it.",
        },
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Privacy Policy                                                     */
/* ------------------------------------------------------------------ */

const privacy: Policy = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  label: "Privacy Policy",
  description:
    "How we collect, use and protect your personal information when you enquire about or order a cake, and your rights under GDPR.",
  intro:
    "We respect your privacy and only collect the information we need to make and deliver your cake. This policy explains what we collect, why we collect it, and the rights you have under the General Data Protection Regulation (GDPR).",
  highlights: [
    "We only collect what we need to **take and deliver your order**.",
    "We **never sell** your information or send marketing without your permission.",
    "Our website **doesn’t use** tracking, analytics or advertising cookies.",
    "You can ask to **see, correct or delete** your information at any time.",
  ],
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      blocks: [
        {
          type: "p",
          text: `${site.name} is the data controller for the personal information described in this policy. We’re a home bakery serving ${site.deliveryAreas}, Ireland. If you have any questions about your information, contact us on WhatsApp at ${site.whatsappDisplay}.`,
        },
      ],
    },
    {
      id: "information-we-collect",
      title: "Information we collect",
      blocks: [
        { type: "p", text: "When you enquire about or order a cake, we may collect:" },
        {
          type: "list",
          items: [
            "**Contact details:** your name and phone or WhatsApp number.",
            "**Delivery details:** your address and Eircode, or your chosen collection point.",
            "**Order details:** the date, occasion, flavour, size and design, any name or message for the cake, and any inspiration photos you send us.",
            "**Allergy and dietary information:** anything you tell us about allergies or dietary needs, so we can prepare your cake safely.",
            "**Payment records:** the amount, date and reference of your payment. We never store card details.",
          ],
        },
        {
          type: "p",
          text: "We collect this information directly from you when you use our enquiry form or message us on WhatsApp, Instagram or Facebook.",
        },
      ],
    },
    {
      id: "enquiry-form",
      title: "How our enquiry form works",
      blocks: [
        {
          type: "p",
          text: "Our website enquiry form doesn’t store your details on our website. When you press send, it opens WhatsApp with your details filled in, and nothing reaches us until you choose to send that message. WhatsApp then handles the message under its own privacy policy.",
        },
        {
          type: "p",
          text: "If you add reference photos to the form, they’re shrunk in your browser and uploaded to Cloudinary, our photo storage provider, as soon as you pick them. Each photo gets a hard-to-guess web link, and those links are added to your WhatsApp message so we can see the photos. Please don’t upload photos showing anything private. We delete reference photos once they’re no longer needed for your order, and you can ask us to delete them sooner.",
        },
      ],
    },
    {
      id: "how-we-use-it",
      title: "How we use your information",
      blocks: [
        {
          type: "p",
          text: "We use your information only for the purposes below, and only where the law allows us to:",
        },
        {
          type: "table",
          head: ["Purpose", "Legal basis"],
          rows: [
            ["Quoting, preparing and delivering your order, and arranging collection", "Performing our contract with you"],
            ["Keeping you updated about your order by WhatsApp or phone", "Performing our contract with you"],
            ["Preparing your cake safely around allergies you tell us about", "Your explicit consent, given when you share this information"],
            ["Keeping business and tax records", "Our legal obligations under Irish law"],
            ["Handling questions, complaints and refunds", "Our legitimate interest in running our business fairly"],
          ],
        },
        {
          type: "p",
          text: "We won’t send you marketing messages unless you’ve asked us to, and you can opt out at any time.",
        },
      ],
    },
    {
      id: "sharing",
      title: "Who we share it with",
      blocks: [
        { type: "p", text: "We never sell or rent your personal information. We only share it when necessary, with:" },
        {
          type: "list",
          items: [
            "**Messaging services** we use to talk to you, such as WhatsApp, Instagram and Facebook (all run by Meta).",
            "**Our website host**, which processes basic technical information to keep our website running securely.",
            "**Cloudinary**, which stores any reference photos you upload through our enquiry form.",
            "**Our accountant or tax adviser**, where needed for our business records.",
            "**Public authorities**, where we’re required to by law.",
          ],
        },
        {
          type: "p",
          text: "Some of these providers may process information outside the European Economic Area. Where they do, they must protect it with appropriate safeguards, such as the European Commission’s Standard Contractual Clauses.",
        },
      ],
    },
    {
      id: "how-long-we-keep-it",
      title: "How long we keep it",
      blocks: [
        {
          type: "p",
          text: "We keep your information only for as long as we need it for the purposes above. Order and payment records are kept for six years, as required by Irish tax law. Other information, such as messages and photos you send us, is deleted when it’s no longer needed, and you can ask us to delete it sooner.",
        },
      ],
    },
    {
      id: "your-rights",
      title: "Your rights",
      blocks: [
        { type: "p", text: "Under GDPR, you have the right to:" },
        {
          type: "list",
          items: [
            "**Access** the personal information we hold about you.",
            "**Correct** information that’s inaccurate or incomplete.",
            "**Delete** your information, where we don’t need to keep it for legal reasons.",
            "**Restrict or object** to how we use your information.",
            "**Data portability:** receive your information in a commonly used format.",
            "**Withdraw consent** at any time, where we rely on your consent.",
          ],
        },
        {
          type: "p",
          text: "To use any of these rights, message us on WhatsApp. We’ll respond within one month.",
        },
        {
          type: "p",
          text: "If you’re unhappy with how we’ve handled your information, you can complain to the Data Protection Commission at [dataprotection.ie](https://www.dataprotection.ie). We’d appreciate the chance to put things right first, so please contact us before you do.",
        },
      ],
    },
    {
      id: "cookies",
      title: "Cookies",
      blocks: [
        {
          type: "p",
          text: "Our website doesn’t use advertising, analytics or tracking cookies, so we don’t ask you to accept any. If we add tools that use non-essential cookies in future, we’ll update this policy and ask for your consent first.",
        },
        {
          type: "p",
          text: "When you follow a link to WhatsApp, Instagram or Facebook, you leave our website, and those services’ own privacy and cookie policies apply.",
        },
      ],
    },
    {
      id: "security",
      title: "Keeping your information safe",
      blocks: [
        {
          type: "p",
          text: "We take sensible steps to protect your information, including keeping it on password-protected devices and accounts and sharing it only when necessary. Our website is served over a secure, encrypted (HTTPS) connection.",
        },
      ],
    },
    {
      id: "children",
      title: "Children",
      blocks: [
        {
          type: "p",
          text: "We don’t knowingly collect information from children under 16. If you’re under 16, please ask a parent or guardian to order for you.",
        },
      ],
    },
    {
      id: "changes-to-policy",
      title: "Changes to this policy",
      blocks: [
        {
          type: "p",
          text: "We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated.",
        },
      ],
    },
  ],
};

export const policies = { refund, delivery, allergens, terms, privacy } as const;

/** Display order for the hub page, footer and "related" links. */
export const policyList: Policy[] = [refund, delivery, allergens, terms, privacy];

/** Approximate reading time in minutes. */
export function readingMinutes(p: Policy) {
  const text = [
    p.intro,
    ...p.highlights,
    ...p.sections.flatMap((s) => [
      s.title,
      ...s.blocks.flatMap((b) => {
        switch (b.type) {
          case "p":
          case "note":
            return [b.text];
          case "list":
          case "steps":
          case "tags":
            return b.items;
          case "cards":
            return b.items.flatMap((c) => [c.label, c.title, c.text]);
          case "table":
            return b.rows.flat();
        }
      }),
    ]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}
