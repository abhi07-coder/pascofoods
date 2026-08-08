/**
 * Every string that appears on the homepage lives here.
 * Copy is taken verbatim from the current pascofoods.co.uk homepage.
 * Keeping it separate from the components means the wording can be edited
 * (or later fed from a CMS) without touching any layout code.
 */

export const site = {
  name: "Pasco Foods",
  legalName: "Pasco Foods Limited",
  tagline: "Natures Finest Flavours",
  phone: "01942 493220",
  phoneHref: "tel:+441942493220",
  email: "sales@pascofoods.com",
  address: [
    "Pasco Foods Limited",
    "Pasco House",
    "Makerfield Way",
    "Ince-in-Makerfield",
    "Wigan WN2 2PR",
  ],
  copyright: "Copyright © 2026 All Rights Reserved.",
  credit: "Made with ❤️ by Abhishek Kumar",
};

export const announcement = "Please note: our online shop is temporarily closed";

export const nav = [
  { label: "Special Offers", href: "#bundles" },
  { label: "Products", href: "#pastes" },
  { label: "Bundles", href: "#bundles" },
  { label: "Recipes", href: "#recipes" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Fast Kitchen · New",
  titleTop: "No prep,",
  titleBottom: "no fuss.",
  italic: "Instant great taste!",
  seal: "Try it to believe it",
  quick: "Quick & Easy",
  cta: { label: "View all sauces", href: "#pastes" },
  secondary: { label: "Our story", href: "#story" },
  image: "/images/hero-sauces.jpg",
  imageAlt: "The Pasco Fast Kitchen range of Indian cooking sauces",
};

export const valueProps = [
  {
    title: "Made in the UK",
    body: "Made in the UK using the finest blend of spices & herbs from around the world.",
    icon: "mortar" as const,
  },
  {
    title: "Over 30 years",
    body: "Natural, authentic Indian flavours for over 30 years.",
    icon: "leaf" as const,
  },
  {
    title: "Award winning",
    body: "Award winning sauces and flavours, first created in our family kitchen.",
    icon: "rosette" as const,
  },
];

export const factoryShop = {
  lead: "Free order collection from our factory shop",
  detail: "Send your order to",
};

export const welcome = {
  eyebrow: "Welcome",
  title: "Welcome to Pasco Foods",
  body: "Our products have been created using only the finest blends of herbs and spices sourced to create that homemade authentic flavour.",
  cta: { label: "Join our mailing list", href: "#mailing-list" },
};

export const pastes = {
  eyebrow: "Cooking pastes",
  title: "A secret blend, kept in the family",
  body: [
    "Our cooking pastes are made using a secret blend of herbs and spices only known to the Pasco family.",
    "Perfect as a base for a curry or as a marinade to roast, grill or barbecue.",
  ],
  cta: { label: "View all pastes", href: "#bundles" },
  image: "/images/cooking-pastes.jpg",
  imageAlt: "Pasco Tikka, Tandoori and Kebab cooking pastes",
};

export const bundles = {
  eyebrow: "Shop & save",
  title: "Shop & Save",
  subtitle: "With our bundles",
  items: [
    {
      name: "Curry Paste Bundle",
      note: "Rajasthani Jalfrezi, Punjabi Butter Chicken & Goan Vindaloo",
      price: "£5",
      image: "/images/bundle-curry-pastes.jpg",
    },
    {
      name: "Marinade Bundle",
      note: "Tikka, Tandoori & Kebab marinade pastes",
      price: "£5",
      image: "/images/bundle-marinades.jpg",
    },
    {
      name: "Cooking Sauce Bundle",
      note: "Three of our most-loved authentic cooking sauces",
      price: "£5",
      image: "/images/bundle-sauces.jpg",
    },
  ],
  cta: "Shop now",
};

export const story = {
  eyebrow: "The Pasco story",
  title: "The Pasco Story",
  since: "Since 1990",
  chapters: [
    {
      year: "1990",
      heading: "Four curry pastes and one kitchen",
      body: "Our business began in our kitchen in 1990 with four curry pastes that we supplied to our local curry house. Before we knew it word spread and we were supplying curry pastes up and down the country.",
      image: "/images/story-founders.jpg",
      imageAlt: "The Pasco family founders in their first retail shop",
    },
    {
      year: "1995",
      heading: "A retail range for every home",
      body: "In 1995, we decided to create a retail range so everyone could enjoy the joys of authentic indian food and cooking in their own homes - trouble was everything on the market was mass produced and contained saturated fats, E numbers, additives, preservatives, thick starches and far too much water. From that day we made it our mission to create natural, honest flavours.",
      image: "/images/story-farm.jpg",
      imageAlt: "Pasco chilli plants growing on the family farm in India",
    },
    {
      year: "2000",
      heading: "Our own farms, our own spices",
      body: "Five years later and after a lot of curry making we created a 100% natural cooking sauce that was free from additives, preservatives, and was gluten free and authentic! But that was not enough for us, we then decided to grow our own spices on our own farm plantations in India and work in partnership with farmers to allow us to be in control of the best spices and herbs from day one.",
      image: "/images/story-jars.jpg",
      imageAlt: "Pasco Kashmiri Masala, Tandoori and Tikka pastes with fresh chillies and lime",
    },
  ],
};

/** Signature panel — set like the printed panel on the back of a Pasco jar. */
export const jarPanel = {
  kicker: "What goes in the jar",
  title: "100% natural",
  free: ["Additives", "Preservatives", "Gluten", "E numbers", "Thick starches", "Saturated fats"],
  in: [
    { key: "Spices & herbs", value: "Grown on our own farm plantations in India" },
    { key: "Blend", value: "Known only to the Pasco family" },
    { key: "Made in", value: "Wigan, United Kingdom" },
    { key: "Flavours", value: "Natural and honest, since 1990" },
  ],
  footnote: "Free from additives, preservatives, gluten free and authentic",
};

export const deliveryBar = [
  {
    title: "Standard P&P",
    body: "Standard P&P will be 3-5 working days delivery (UK delivery only).",
    icon: "van" as const,
  },
  {
    title: "Free delivery",
    body: "FREE delivery on orders over £15.",
    icon: "basket" as const,
  },
  {
    title: "Stay in touch",
    body: "Sign up to our mailing list to get the latest Pasco promotions and offers.",
    icon: "mail" as const,
  },
];

export const recipes = {
  eyebrow: "Recipes",
  title: "Make your favourite dish with Pasco",
  subtitle: "Why not try our tasty recipes?",
  items: [
    {
      name: "Hydrabadi Biryani",
      note: "Traditionally made using lamb",
      time: "50 mins",
      serves: "Serves 4",
      image: "/images/recipe-biryani.jpg",
    },
    {
      name: "Methi Chicken",
      note: "Enhance the flavour of chicken dishes",
      time: "50 mins",
      serves: "Serves 4",
      image: "/images/recipe-methi-chicken.jpg",
    },
    {
      name: "Stuffed Mushrooms",
      note: "Perfect for the Summer BBQ",
      time: "50 mins",
      serves: "Serves 4",
      image: "/images/recipe-stuffed-mushrooms.jpg",
    },
    {
      name: "Lamb Bhuna Gosht",
      note: "Made with Pasco Madras Curry Paste",
      time: "50 mins",
      serves: "Serves 4",
      image: "/images/recipe-lamb-bhuna.jpg",
    },
  ],
};

export const defra = {
  eyebrow: "Factory visit",
  title: "Defra Factory Visit and Tour",
  body: "We were delighted to recently host a factory visit and tour to the Department for Environment, Food and Rural Affairs.",
  images: [
    { src: "/images/defra-1.jpg", alt: "Defra visitors touring the Pasco production floor" },
    { src: "/images/defra-2.jpg", alt: "The Defra group in the Pasco factory" },
    { src: "/images/defra-3.jpg", alt: "Pasco production line during the Defra tour" },
    { src: "/images/defra-4.jpg", alt: "Stainless steel cooking vessels at the Pasco factory" },
  ],
};

export const testimonials = {
  eyebrow: "Testimonials",
  title: "Testimonials",
  subtitle: "Some of the kind words people have shared about our products.",
  items: [
    {
      quote:
        "I have tried Pasco's mango chutney, chilli garlic pickle and hot curry paste. Very authentic Indian taste. Hot curry paste is my favourite now, it gives amazing taste to my curries whether it's Veg or Non veg. Love these products.",
      author: "Mrs. Shinde",
      source: "google.com review",
    },
    {
      quote:
        "We have tried the pickles and the spices they are very tasty. Just like Indian home taste. Really awesome!! Thank you Pasco Foods!",
      author: "Kirti Paik",
      source: "google.com review",
    },
    {
      quote:
        "Delicious taste, authentic Indian flavours! I recommend everyone to try Pasco pickles and curry pastes.",
      author: "Swapnil Khandekar",
      source: "google.com review",
    },
  ],
};

export const brands = {
  eyebrow: "Our brands",
  title: "Our Brands",
  items: [
    { name: "Al Rifai", image: "/images/brand-al-rifai.png" },
    { name: "NYC Mustard", image: "/images/brand-nyc.png" },
    { name: "Pasco", image: "/images/brand-pasco.png" },
    { name: "Pasta Roma", image: "/images/brand-pasta-roma.png" },
    { name: "Yellow River", image: "/images/brand-yellow-river.png" },
  ],
};

export const mailingList = {
  eyebrow: "Mailing list",
  title: "Join our Mailing List",
  body: "Sign up here to our mailing list to be entered into competitions, receive the latest recipes and get Pasco promotions!",
  required: "* indicates required",
  cta: "Subscribe",
  image: "/images/mailing-list-bg.jpg",
};

export const footerLinks = [
  { label: "Products", href: "#pastes" },
  { label: "Bundles", href: "#bundles" },
  { label: "Contact", href: "#contact" },
  { label: "Home", href: "#top" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Refund Policy", href: "#" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" as const },
  { label: "Instagram", href: "#", icon: "instagram" as const },
  { label: "TikTok", href: "#", icon: "tiktok" as const },
  { label: "LinkedIn", href: "#", icon: "linkedin" as const },
];
