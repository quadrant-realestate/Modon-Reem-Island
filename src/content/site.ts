/**
 * Single place to edit all campaign copy, contact details and imagery.
 * Only verified information belongs here. Leave contact fields empty until confirmed.
 */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://modon.quadrant.ae",
  projectName: "Modon | Reem Island", // working name - change here if the official name differs
  shortName: "MODON | REEM ISLAND",
  developer: "Modon",
  locationLabel: "Reem Island, Abu Dhabi",
  statusLabel: "Pre-Launch / Coming Soon",
  parent: { name: "Quadrant", url: "https://quadrant.ae" },

  hero: {
    eyebrow: "PRE-LAUNCH / COMING SOON",
    title: "MODON | REEM ISLAND",
    subtitle: "A New Perspective on Island Living.",
    description:
      "Discover what could be one of the next exciting developments on Reem Island, Abu Dhabi. Register your interest to receive updates and be among the first to know when more information becomes available.",
    primaryCta: "REGISTER YOUR INTEREST",
    secondaryCta: "EXPLORE THE LOCATION",
  },

  intro: {
    heading: "A New Vision for Reem Island",
    paragraphs: [
      "Reem Island is one of Abu Dhabi's most talked-about island addresses, and buyers and investors are already watching for what comes next.",
      "This page has been created for those who want to stay ahead. No pricing or timelines have been confirmed publicly, so rather than speculate, we are inviting you to register your interest and receive verified information the moment it is released.",
      "Early registrants will be among the first to hear about project details, launch announcements and next steps.",
    ],
  },

  // Gallery: add more entries here when the client sends additional images (drop files in /public/images).
  // Images are illustrative only until official project imagery is released.
  images: {
    hero: { src: "/images/hero-abu-dhabi-night.jpg", alt: "Abu Dhabi skyline at night reflected on calm water" },
    intro: { src: "/images/towers-vertical.jpg", alt: "Glass towers rising above a landscaped plaza in Abu Dhabi" },
    location: { src: "/images/coastline-skyline.jpg", alt: "Abu Dhabi coastline and skyline on a clear day" },
    aboutHero: { src: "/images/mosque-hero.jpg", alt: "Sheikh Zayed Grand Mosque at twilight reflected in still water, Abu Dhabi" },
    locationHero: { src: "/images/marina-wide.jpg", alt: "Marina with yachts surrounded by waterfront towers" },
    band: { src: "/images/rooftop-terrace.jpg", alt: "Illustrative landscaped rooftop terrace at dusk" },
    // The image supplied by the client. Caption is editable (requested: "ADGM").
    vision: {
      src: "/images/reem-island.png",
      alt: "Illustrative architectural view of a waterfront tower development on Reem Island, Abu Dhabi",
      caption: "ADGM",
    },
    galleryHero: { src: "/images/gallery-hero.jpg", alt: "Abu Dhabi skyline at night with illuminated towers over dark water" },
    contactHero: { src: "/images/contact-hero.jpg", alt: "Abu Dhabi skyline across calm water in soft morning light" },
    registerHero: { src: "/images/register-hero.jpg", alt: "Sunset over the Abu Dhabi waterfront" },
    contactForm: { src: "/images/reception.jpg", alt: "Illustrative grand lobby with a marble reception desk" },
    // Every image must be unique. Use `wide` for landscape shots, `tall` for portrait shots.
    gallery: [
      { src: "/images/dubai-skyline.jpg", alt: "Dubai skyline with the Burj Khalifa at dusk", wide: true },
      {
        src: "/images/reem-island.png",
        alt: "Illustrative architectural view of a waterfront tower development on Reem Island, Abu Dhabi",
        caption: "ADGM", // editable caption requested by the client
        tall: true,
      },
      { src: "/images/towers-sunset.jpg", alt: "Glass towers at sunset beside a modern pavilion", tall: true },
      { src: "/images/architecture-detail.jpg", alt: "Sculptural white architecture beneath palm fronds", tall: true },
      { src: "/images/abu-dhabi-waterfront.jpg", alt: "Abu Dhabi waterfront skyline with a boat on deep blue water", wide: true },
      { src: "/images/marina-vertical.jpg", alt: "Yachts moored along a palm-lined marina promenade", tall: true },
      { src: "/images/living-room.jpg", alt: "Illustrative contemporary living room with city views", tall: true },
      { src: "/images/lounge-chair.jpg", alt: "Illustrative designer lounge chair beside a floor-to-ceiling window", tall: true },
    ] as { src: string; alt: string; caption?: string; wide?: boolean; tall?: boolean }[],
    galleryNote:
      "Imagery is illustrative only and does not represent official project renders. Official visuals will be published when released.",
  },

  location: {
    heading: "Set on Reem Island, Abu Dhabi",
    body: [
      "The only location reference confirmed to date is Reem Island, Abu Dhabi.",
      "Details on surrounding points of interest, including the relevance of ADGM and any distances or travel times, will be added once they have been verified.",
    ],
    points: [
      { label: "Island", value: "Reem Island" },
      { label: "Emirate", value: "Abu Dhabi, UAE" },
      { label: "Status", value: "Pre-launch" },
    ],
  },

  // Figures from the Modon masterplan overview video (shared 8 Dec 2026). Edit here.
  masterplan: {
    kicker: "The Masterplan",
    title: "Masterplan at a Glance",
    lead: "Three districts, designed as one, connected by nature and surrounded by water.",
    stats: [
      { value: "3", label: "Districts" },
      { value: "14,000+", label: "Homes" },
      { value: "50,000+", label: "Residents" },
      { value: "2,000+", label: "Headquarters" },
      { value: "40,000+", label: "Employees" },
      { value: "3", label: "Shopping Destinations" },
      { value: "2", label: "Retail Plazas" },
      { value: "1 km", label: "Comfort-Cooled Walkways" },
      { value: "1.5 km", label: "Green Spine" },
      { value: "7", label: "Hotels & Resorts" },
      { value: "1,000+", label: "Hotel Keys" },
      { value: "3", label: "Healthcare Facilities" },
      { value: "5", label: "Schools & Early Learning Centres" },
      { value: "30 min", label: "AlMarkaz ADGM to DIFC" },
      { value: "7", label: "Bridges" },
      { value: "70", label: "Berth Marina" },
    ],
    // Official stills supplied by the client (Modon / AlMarkaz ADGM renders), split by the page they appear on.
    pages: {
      home: [
        { src: "/images/official-cover.jpg", alt: "AlMarkaz ADGM towers rising above the waterfront and mangroves", caption: "" },
        { src: "/images/official-districts.jpg", alt: "Aerial view of the AlMarkaz ADGM masterplan towers beside the waterway and mangroves", caption: "Three Districts" },
      ],
      about: [
        { src: "/images/official-homes.jpg", alt: "Terraced residential building above a landscaped plaza", caption: "Homes & Communities" },
        { src: "/images/official-workplaces.jpg", alt: "Aerial view of office buildings, green terraces and walkways", caption: "Workplaces" },
        { src: "/images/official-healthcare.jpg", alt: "Healthcare professionals in a sunlit atrium", caption: "Healthcare & Schools" },
      ],
      location: [
        { src: "/images/official-connectivity.jpg", alt: "AlMarkaz ADGM train on a waterfront bridge with the towers behind", caption: "Connected: ADGM to DIFC" },
        { src: "/images/official-walkways.jpg", alt: "Comfort-cooled walkway with a glass canopy and planting", caption: "Comfort-Cooled Walkways" },
        { src: "/images/official-shopping.jpg", alt: "Evening dining terrace in a landscaped retail plaza", caption: "Shopping & Retail Plazas" },
        { src: "/images/official-hotels.jpg", alt: "Waterfront hotel terrace overlooking the beach and sea", caption: "Hotels & Resorts" },
      ],
    },
    logo: { src: "/images/official-logo.jpg", alt: "AlMarkaz ADGM logo with the Modon wordmark" },
    modelVideo: {
      src: "/videos/masterplan-model.mp4",
      poster: "/images/masterplan-model-poster.jpg",
      caption: "The Masterplan Model",
      kicker: "The Masterplan Model",
      title: "See the Masterplan Come to Life",
      text: "A closer look at the masterplan model: three districts, designed as one, connected by nature and surrounded by water.",
      points: [
        "14,000+ homes for 50,000+ residents",
        "2,000+ headquarters and 40,000+ employees",
        "1 km of comfort-cooled walkways and a 1.5 km green spine",
        "30 minutes from AlMarkaz ADGM to DIFC",
      ],
    },
    video: { src: "/videos/almarkaz-teaser.mp4", poster: "/images/almarkaz-teaser-poster.jpg", caption: "What next looks like" },
    note: "Figures are taken from Modon's masterplan overview and are subject to change. Imagery is illustrative only.",
  },

  // Leave empty until confirmed. Empty values are not displayed.
  contact: {
    phone: "", // e.g. "+971 4 000 0000"
    email: "", // e.g. "info@quadrant.ae"
    whatsapp: "", // digits only with country code, e.g. "971500000000"
    website: "https://modon.quadrant.ae",
  },

  seo: {
    title: "Modon Reem Island | Pre-Launch Register Your Interest | Abu Dhabi",
    description:
      "Register your interest in a new Modon development on Reem Island, Abu Dhabi. Pre-launch enquiries for buyers and investors. Receive verified updates and launch announcements.",
    keywords: [
      "Modon Reem Island",
      "Reem Island Abu Dhabi",
      "Abu Dhabi real estate",
      "Reem Island property",
      "new launch Abu Dhabi",
      "off-plan Abu Dhabi",
      "Reem Island investment",
      "Abu Dhabi property investors",
    ],
  },

  legal: {
    disclaimer:
      "This website is an independent pre-launch information and enquiry page. It is not the official website of Modon and does not represent an official sales offer. All imagery is illustrative. Project details are subject to change and have not been confirmed.",
  },
};
