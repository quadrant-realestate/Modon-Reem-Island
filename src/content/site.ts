/**
 * Single place to edit all campaign copy, contact details and imagery.
 * Project details come from the official Modon Equinox Residences fact sheet and brochure (12 Dec 2026).
 * Leave contact fields empty until confirmed.
 */
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://almarkaz.quadrant.ae",
  projectName: "Equinox Residences Abu Dhabi | AlMarkaz ADGM",
  shortName: "EQUINOX RESIDENCES",
  developer: "Modon",
  locationLabel: "AlMarkaz ADGM, Abu Dhabi",
  statusLabel: "Register Your Interest",
  parent: { name: "Quadrant", url: "https://quadrant.ae" },

  hero: {
    eyebrow: "ALMARKAZ ADGM / ABU DHABI",
    title: "EQUINOX RESIDENCES",
    subtitle: "High Performance Living at AlMarkaz ADGM.",
    description:
      "Branded residences at AlMarkaz ADGM, Abu Dhabi: a new expression of performance luxury. One and two bedroom residences from AED 3.1M on a 40/60 payment plan, with handover in September 2030. Register your interest to receive the full details.",
    primaryCta: "REGISTER YOUR INTEREST",
    secondaryCta: "VIEW THE RESIDENCES",
  },

  intro: {
    heading: "Vitality Is the New Currency",
    paragraphs: [
      "Equinox Residences Abu Dhabi are conceived for those who measure their success by experience, precision and personal mastery. Every detail reflects a life without compromise, defined by exceptional design and unparalleled service.",
      "Standing beside the twin silhouettes of L'IMAD Towers on AlMarkaz ADGM, the residences connect directly to the towers and to Equinox Hotel Abu Dhabi, placing resident-only sanctuaries alongside the wider Equinox world.",
      "Register your interest to receive official availability, pricing and payment plan details, and to be among the first to hear about the next steps.",
    ],
  },

  // Official Equinox Residences details. Edit here.
  equinox: {
    name: "Equinox Residences Abu Dhabi",
    tagline: "High Performance Living",
    kicker: "The Residences",
    lead: "A new expression of performance luxury in Abu Dhabi.",
    keyFacts: [
      { value: "1 & 2", label: "Bedroom Residences" },
      { value: "AED 3.1M", label: "Starting From" },
      { value: "40 / 60", label: "Payment Plan" },
      { value: "Sep 2030", label: "Handover" },
    ],
    units: [
      {
        name: "Meridian",
        type: "1 Bedroom",
        avgGsa: "89",
        planGsa: "91",
        from: "3.1M",
        levels: "Levels 02-15 & 17-26",
        views: "Green Spine, City and Waterfront views",
        plan: { src: "/images/fp-meridian.jpg", alt: "Meridian one bedroom floor plan with room schedule" },
        rooms: [
          ["Living & Dining Room", "3.5 x 6.1 m"],
          ["Kitchen", "3.8 x 3.3 m"],
          ["Master Bedroom", "3.5 x 4.2 m"],
          ["Walk-in Closet", "1.5 x 2.5 m"],
          ["Master Bathroom", "2.2 x 2.5 m"],
          ["Powder Room", "2.0 x 2.0 m"],
          ["Laundry", "1.5 x 0.8 m"],
          ["Balcony", "1.8 x 7.0 m"],
        ],
      },
      {
        name: "Solstice",
        type: "2 Bedroom",
        avgGsa: "148",
        planGsa: "157",
        from: "4.9M",
        levels: "Levels 02-15 & 17-27",
        views: "Green Spine, City and Waterfront views",
        plan: { src: "/images/fp-solstice.jpg", alt: "Solstice two bedroom floor plan with room schedule" },
        rooms: [
          ["Living Room", "5.0 x 4.6 m"],
          ["Kitchen & Dining", "5.0 x 5.3 m"],
          ["Master Bedroom", "3.9 x 3.9 m"],
          ["Master Bathroom", "2.5 x 3.0 m"],
          ["Walk-in Closet", "2.7 x 2.0 m"],
          ["Bedroom 2", "3.9 x 3.9 m"],
          ["Bathroom 2", "2.6 x 1.8 m"],
          ["Powder Room", "1.4 x 3.4 m"],
          ["Maid's Room", "2.2 x 2.3 m"],
          ["Maid's Bath", "2.2 x 1.3 m"],
          ["Laundry", "0.8 x 0.8 m"],
          ["Balcony", "1.8 x 9.5 m"],
        ],
      },
      {
        name: "Aurora",
        type: "2 Bedroom",
        avgGsa: "175",
        planGsa: "175",
        from: "6.1M",
        levels: "Levels 17-27",
        views: "Green Spine, City and Waterfront views",
        plan: { src: "/images/fp-aurora.jpg", alt: "Aurora two bedroom floor plan with room schedule" },
        rooms: [
          ["Living & Dining Room", "8.3 x 7.1 m"],
          ["Kitchen", "3.9 x 2.7 m"],
          ["Master Bedroom", "4.3 x 3.9 m"],
          ["Master Bathroom", "2.5 x 3.0 m"],
          ["Walk-in Closet", "2.5 x 1.8 m"],
          ["Bedroom", "4.3 x 3.1 m"],
          ["Bathroom", "2.7 x 2.5 m"],
          ["Powder Room", "1.5 x 2.2 m"],
          ["Maid's Room", "3.0 x 2.2 m"],
          ["Maid's Bath", "1.5 x 1.7 m"],
          ["Laundry / Storage", "1.5 x 1.7 m"],
          ["Balcony (Living)", "1.8 x 5.4 m"],
          ["Balcony (Master Bedroom)", "2.7 x 1.6 m"],
        ],
      },
    ],
    amenitiesLead:
      "Operated by Equinox specialists, the resident-only amenities deliver curated performance and recovery studios, alongside communal spaces with a private-club sensibility.",
    amenities: [
      { title: "Strength Floor", text: "Dedicated strength training for residents.", img: "/images/eq-strength.jpg" },
      { title: "Fitness Studio", text: "In-residence training, available 24/7 to members.", img: "/images/eq-fitness.jpg" },
      { title: "Yoga Studio", text: "A calm studio for movement and mindfulness.", img: "/images/eq-yoga.jpg" },
      { title: "Regeneration & Recovery", text: "Science-backed recovery to restore body and mind.", img: "/images/eq-regeneration.jpg" },
      { title: "Treatment Rooms", text: "Private rooms for therapies and treatments.", img: "/images/eq-treatment.jpg" },
      { title: "Recovery Studio", text: "Dedicated recovery studios operated by specialists.", img: "/images/eq-recovery.jpg" },
      { title: "Sky Terrace & Pool", text: "A terrace pool with waterfront views, plus a podium pool.", img: "/images/eq-skyterrace.jpg" },
      { title: "Members' Lounge", text: "A private-club space to gather, unwind and connect.", img: "/images/eq-lounge.jpg" },
      { title: "Lobby & Concierge", text: "A grand arrival with a dedicated 24/7 concierge.", img: "/images/eq-lobby.jpg" },
      { title: "Cinema", text: "A private screening room for residents.", img: "/images/eq-cinema.jpg" },
    ],
    connections: [
      "Direct connection to Equinox Hotel Abu Dhabi",
      "World-class dining and a flagship Equinox Health Club at your doorstep",
      "Restaurants and boutiques",
      "Complete privacy for residents, separated by discretion",
    ],
    paymentPlan: {
      summary: "40 / 60",
      note: "40% during construction in seven payments, 60% on completion.",
      rows: [
        { milestone: "Down Payment", pct: "5%", date: "On Reservation" },
        { milestone: "1st Instalment", pct: "5%", date: "Jun 2027" },
        { milestone: "2nd Instalment", pct: "5%", date: "Dec 2027" },
        { milestone: "3rd Instalment", pct: "5%", date: "Jun 2028" },
        { milestone: "4th Instalment", pct: "10%", date: "Dec 2028" },
        { milestone: "5th Instalment", pct: "5%", date: "Jun 2029" },
        { milestone: "6th Instalment", pct: "5%", date: "Dec 2029" },
        { milestone: "Handover", pct: "60%", date: "At Completion, Sep 2030" },
      ],
    },
    distances: [
      { time: "3 min", place: "The Galleria" },
      { time: "5 min", place: "Louvre Abu Dhabi" },
      { time: "20 min", place: "Disneyland Abu Dhabi" },
      { time: "25 min", place: "Zayed International Airport" },
      { time: "30 min", place: "AlMarkaz to DIFC, via Etihad Rail" },
    ],
    note:
      "Prices, availability and the payment plan are subject to change and confirmation. Floor plans and areas are indicative, based on preliminary development plans, and may vary. Source: Modon Equinox Residences fact sheet and brochure.",
  },

  // Every image on the site is used exactly once. Do not reuse a file in another slot (amenities and interiors
  // live in site.equinox.amenities and components/Residences.tsx). Official renders and brand imagery from the Modon brochure.
  images: {
    intro: { src: "/images/eq-entrance-day.jpg", alt: "Equinox Residences entrance by day with the L'IMAD Towers behind" },
    aboutHero: { src: "/images/mood-sunset.jpg", alt: "Silhouette in meditation at sunset: vitality is the new currency" },
    locationHero: { src: "/images/eq-aerial.jpg", alt: "Aerial view of AlMarkaz ADGM, the green spine and the marina" },
    residencesHero: { src: "/images/eq-plaza.jpg", alt: "AlMarkaz ADGM plaza and the twin L'IMAD Towers by day" },
    // Home hero slideshow (each image used only here).
    heroSlides: [
      { src: "/images/eq-skyline-gold.jpg", alt: "AlMarkaz ADGM skyline at golden hour" },
      { src: "/images/eq-balcony-dusk.jpg", alt: "Equinox Residences terrace pool above the waterfront and bridge at dusk" },
      { src: "/images/eq-podium.jpg", alt: "Equinox Residences podium, pool terrace and tower at dusk" },
      { src: "/images/eq-skyline.jpg", alt: "AlMarkaz ADGM skyline with the twin L'IMAD Towers above the mangroves" },
    ],
    // Portrait tower render used in the home "vision" section.
    vision: {
      src: "/images/eq-tower.jpg",
      alt: "Equinox Residences tower beside the L'IMAD Towers on AlMarkaz ADGM",
      caption: "ADGM",
    },
    galleryHero: { src: "/images/mood-athletes.jpg", alt: "Two athletes in a dark studio: movement and vitality" },
    contactHero: { src: "/images/mood-skyline-bw.jpg", alt: "Black and white aerial of the AlMarkaz ADGM towers at dusk" },
    registerHero: { src: "/images/mood-community-bw.jpg", alt: "Black and white view of AlMarkaz ADGM homes, green spine and towers" },
    contactForm: { src: "/images/eq-entrance.jpg", alt: "Equinox Residences entrance at dusk with a landscaped drop-off" },
    // Gallery: images not used anywhere else. Use `wide` for landscape shots, `tall` for portrait shots.
    gallery: [
      { src: "/images/eq-kitchen.jpg", alt: "Residence kitchen with a stone island", wide: true },
      { src: "/images/mood-balcony-bw.jpg", alt: "Black and white terrace overlooking the AlMarkaz skyline" },
      { src: "/images/eq-concierge.jpg", alt: "Dedicated concierge: a table of fresh dishes and drinks" },
      { src: "/images/mood-splash.jpg", alt: "Regeneration: water splashed over a face" },
      { src: "/images/mood-lifestyle.jpg", alt: "Community: a collective of high performers", wide: true },
      { src: "/images/mood-nutrition.jpg", alt: "Nutrition: fuel and indulgence", tall: true },
      { src: "/images/mood-stairs.jpg", alt: "Movement: a figure on a striped staircase", tall: true },
      { src: "/images/mood-tower-bw.jpg", alt: "Black and white view looking down on a tower terrace", tall: true },
    ] as { src: string; alt: string; caption?: string; wide?: boolean; tall?: boolean }[],
    galleryNote:
      "Official Equinox Residences renders and brand imagery from Modon. Imagery is illustrative and subject to change.",
  },

  location: {
    heading: "At the Heart of AlMarkaz ADGM",
    body: [
      "Equinox Residences stand beside the twin L'IMAD Towers in AlMarkaz ADGM, Abu Dhabi, a district with its own railway station, marina and 6 km of waterfront.",
      "Louvre Abu Dhabi is 5 minutes away, The Galleria 3 minutes, and Zayed International Airport 25 minutes.",
    ],
    points: [
      { label: "District", value: "AlMarkaz ADGM" },
      { label: "Emirate", value: "Abu Dhabi, UAE" },
      { label: "Handover", value: "September 2030" },
    ],
  },

  // AlMarkaz ADGM figures from the Equinox brochure and Modon masterplan overview. Edit here.
  masterplan: {
    kicker: "The Masterplan",
    title: "AlMarkaz ADGM at a Glance",
    lead: "Three districts, designed as one, connected by nature and surrounded by water.",
    stats: [
      { value: "1.3M sqm", label: "Area" },
      { value: "3", label: "Districts" },
      { value: "14,000+", label: "Homes" },
      { value: "50,000+", label: "Residents" },
      { value: "2,000+", label: "Headquarters" },
      { value: "40,000+", label: "Employees" },
      { value: "6 km", label: "Waterfront" },
      { value: "70", label: "Berth Marina" },
      { value: "1 km", label: "Comfort-Cooled Walkways" },
      { value: "1.5 km", label: "Green Spine" },
      { value: "3", label: "Shopping Destinations" },
      { value: "2", label: "Retail Plazas" },
      { value: "7", label: "Hotels & Resorts" },
      { value: "1,000+", label: "Hotel Keys" },
      { value: "3", label: "Healthcare Facilities" },
      { value: "5", label: "Schools & Early Learning Centres" },
      { value: "7", label: "Bridges" },
      { value: "30 min", label: "AlMarkaz ADGM to DIFC" },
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
    note: "Figures are taken from Modon's masterplan overview and brochure and are subject to change. Imagery is illustrative only.",
  },

  // Leave empty until confirmed. Empty values are not displayed.
  contact: {
    phone: "", // e.g. "+971 4 000 0000"
    email: "", // e.g. "info@quadrant.ae"
    whatsapp: "", // digits only with country code, e.g. "971500000000"
    website: "https://almarkaz.quadrant.ae",
  },

  seo: {
    title: "Equinox Residences Abu Dhabi | From AED 3.1M | AlMarkaz ADGM",
    description:
      "1 and 2 bedroom Equinox-branded residences on AlMarkaz ADGM, Abu Dhabi, from AED 3.1M. 40/60 payment plan, handover Sep 2030. Floor plans, prices and amenities.",
    keywords: [
      "Equinox Residences Abu Dhabi",
      "Equinox Residences price",
      "Equinox Residences payment plan",
      "Equinox Residences floor plans",
      "Modon Equinox Residences",
      "AlMarkaz ADGM",
      "branded residences Abu Dhabi",
      "off-plan Abu Dhabi",
      "1 and 2 bedroom apartments Abu Dhabi",
      "40/60 payment plan Abu Dhabi",
    ],
  },

  legal: {
    disclaimer:
      "This is an independent information and enquiry website operated by Quadrant. It is not the official website of Modon or Equinox and does not constitute an offer. Prices, availability, payment plans and specifications are subject to change without notice. All imagery and floor plans are illustrative and indicative only.",
  },
};
