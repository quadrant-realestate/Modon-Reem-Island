import type { Lang } from "./ui";

/**
 * Long-form pages written for search: the Equinox Residences sell-out story and the "next launches" guide.
 * Facts come from Modon's own announcements (Equinox Residences sell-out, 15 December 2026; earlier sell-outs on Modon's media centre)
 * and from the Equinox fact sheet in site.ts. Nothing here guesses at launches Modon has not announced.
 */
export type ArticleKey = "soldOut" | "nextLaunches";

export type Block = { h: string; p?: string[]; list?: string[] };

export type Article = {
  path: string;
  meta: { title: string; description: string };
  kicker: string;
  title: string;
  lead: string;
  published: string; // ISO date
  modified: string; // ISO date
  blocks: Block[];
  faqs: { q: string; a: string }[];
};

export const ARTICLE_PATHS: Record<ArticleKey, string> = {
  soldOut: "/equinox-residences-sold-out",
  nextLaunches: "/next-launches",
};

export const labels: Record<Lang, { updated: string; date: (iso: string) => string; related: string; relatedLinks: { path: string; text: string }[]; faqKicker: string; faqTitle: string; source: string }> = {
  en: {
    updated: "Last updated",
    date: () => "15 December 2026",
    related: "Keep reading",
    relatedLinks: [
      { path: "/next-launches", text: "Next launches at AlMarkaz ADGM" },
      { path: "/equinox-residences-sold-out", text: "Equinox Residences sold out: what happens next" },
      { path: "/residences", text: "Equinox Residences layouts and launch prices" },
      { path: "/location", text: "AlMarkaz ADGM location and travel times" },
      { path: "/register", text: "Join the waitlist" },
    ],
    faqKicker: "Common Questions",
    faqTitle: "Quick Answers",
    source: "Sources: Modon announcement of 15 December 2026 as reported by Zawya and Reuters, and Modon's media centre. This site is independent and is not operated by Modon.",
  },
  ar: {
    updated: "آخر تحديث",
    date: () => "15 ديسمبر 2026",
    related: "تابع القراءة",
    relatedLinks: [
      { path: "/next-launches", text: "الإطلاقات القادمة في المركز ADGM" },
      { path: "/equinox-residences-sold-out", text: "نفاد إكوينوكس ريزيدنسز: ماذا بعد؟" },
      { path: "/residences", text: "تصاميم إكوينوكس ريزيدنسز وأسعار الإطلاق" },
      { path: "/location", text: "موقع المركز ADGM وأوقات التنقل" },
      { path: "/register", text: "انضم إلى قائمة الانتظار" },
    ],
    faqKicker: "أسئلة شائعة",
    faqTitle: "إجابات سريعة",
    source: "المصادر: إعلان مدن بتاريخ 15 ديسمبر 2026 كما نقلته زاوية ورويترز، والمركز الإعلامي لمدن. هذا الموقع مستقل ولا تديره مدن.",
  },
};

const en: Record<ArticleKey, Article> = {
  soldOut: {
    path: ARTICLE_PATHS.soldOut,
    meta: {
      title: "Equinox Residences Sold Out | What Happens Next",
      description: "All 225 Equinox Residences Abu Dhabi homes sold out within hours on 15 Dec 2026 (about AED 1bn). The facts, launch prices and how to join the waitlist.",
    },
    kicker: "News · 15 December 2026",
    title: "Equinox Residences Abu Dhabi Sells Out: What Happens Next",
    lead: "Modon announced that all 225 residences sold out within a few hours of going on sale. Here are the facts, what it means, and how to hear first about released units and the next launches.",
    published: "2026-12-15",
    modified: "2026-12-15",
    blocks: [
      {
        h: "What happened",
        p: [
          "On 15 December 2026, Modon announced the sell-out of Equinox Residences Abu Dhabi at AlMarkaz ADGM. All 225 residences were sold within a few hours of going on sale, generating about AED 1 billion in sales.",
          "Equinox Residences is the first residential launch at AlMarkaz ADGM, Modon's 1.3 million sqm waterfront district beside the twin L'IMAD Towers, and the residences connect to Equinox Hotel Abu Dhabi.",
        ],
      },
      {
        h: "The launch in numbers",
        list: [
          "225 residences, sold out within hours",
          "About AED 1 billion in sales",
          "1 and 2 bedroom layouts: Meridian (1 bedroom), Solstice and Aurora (2 bedrooms)",
          "Launch prices from AED 3.1M (Meridian), AED 4.9M (Solstice) and AED 6.1M (Aurora)",
          "40/60 payment plan with 5% on reservation",
          "Handover in September 2030",
        ],
      },
      {
        h: "Why it sold out so quickly",
        p: [
          "This is our view, based on the facts above. Equinox Residences combined a well-known wellness brand with a hotel connection, a new district with 14,000+ homes and 2,000+ headquarters planned, an entry point of AED 3.1M, and a payment plan that asks for 5% on reservation. It also follows a run of fast Modon sell-outs, including Tara Park on Reem Island and the final phase of Bashayer on Hudayriyat Island in 2026.",
        ],
      },
      {
        h: "What it means if you missed it",
        p: [
          "There are no units on sale from the developer at the moment, and there are no current prices to quote. The launch prices above are for reference only and may not apply to any unit that becomes available later.",
          "Homes can reach the market again through units the developer releases or through resale by owners. Neither is guaranteed, and the price, terms and rules would be set at that time.",
          "This website is independent and is not operated by Modon. We cannot reserve a unit for you. Joining the waitlist means we can contact you if we hear of released or resold units, and about the next launches.",
        ],
      },
      {
        h: "What to do next",
        list: [
          "Join the waitlist so we can contact you first",
          "Decide your budget, layout (1 or 2 bedrooms) and whether you are buying to live or to invest",
          "Read about the next launches at AlMarkaz ADGM and from Modon",
          "Review the Equinox Residences layouts, floor plans and the district location",
        ],
      },
    ],
    faqs: [
      { q: "Is Equinox Residences Abu Dhabi sold out?", a: "Yes. Modon announced on 15 December 2026 that all 225 residences sold out within a few hours of going on sale." },
      { q: "How many residences were there?", a: "225 residences, in 1 and 2 bedroom layouts (Meridian, Solstice and Aurora)." },
      { q: "What were the launch prices?", a: "From AED 3.1M for Meridian (1 bedroom), AED 4.9M for Solstice (2 bedrooms) and AED 6.1M for Aurora (2 bedrooms). These were launch prices and are not current offers." },
      { q: "Can I still buy an Equinox Residence?", a: "Not from the developer right now. A unit could become available if it is released or resold, but that is not guaranteed. Join the waitlist and we will contact you if we hear of one." },
      { q: "When is the handover?", a: "September 2030, according to the launch details." },
    ],
  },
  nextLaunches: {
    path: ARTICLE_PATHS.nextLaunches,
    meta: {
      title: "Next AlMarkaz ADGM & Modon Launches | Waitlist",
      description: "No next AlMarkaz ADGM launch date is announced yet. What we know about the district, Modon's sell-out record, and how to join the waitlist to hear first.",
    },
    kicker: "Guide · Updated 15 December 2026",
    title: "Next Launches at AlMarkaz ADGM and from Modon",
    lead: "Equinox Residences sold out within hours. Here is what is known about what comes next, Modon's record of fast sell-outs, and how to be ready.",
    published: "2026-12-15",
    modified: "2026-12-15",
    blocks: [
      {
        h: "Where things stand",
        p: [
          "As of 15 December 2026 we are not aware of an announced date or details for the next residential launch at AlMarkaz ADGM. We will update this page when Modon announces one.",
          "We do not publish rumours. If you see dates or prices for a new launch elsewhere, check them against Modon's own announcements.",
        ],
      },
      {
        h: "What AlMarkaz ADGM is",
        list: [
          "A 1.3 million sqm waterfront district in Abu Dhabi",
          "14,000+ homes and 50,000+ residents planned",
          "2,000+ headquarters, with 40,000+ employees",
          "A 70-berth marina, a 6 km waterfront and its own railway station",
          "Anchored by the twin L'IMAD Towers, with Equinox Residences as the first residential launch",
        ],
      },
      {
        h: "Modon's recent launches and sell-outs",
        p: ["Modon's recent launches have tended to sell out within hours or days, according to its own announcements:"],
        list: [
          "Equinox Residences Abu Dhabi, AlMarkaz ADGM: 225 residences sold out within hours, about AED 1 billion (December 2026)",
          "Bashayer final phase, Hudayriyat Island: sold out within one day, about AED 1.25 billion (July 2026)",
          "Tara Park, Reem Island: sold out, nearing AED 2 billion (April 2026)",
          "Wadeem plots, Hudayriyat Island: sold out within 72 hours, AED 5.5 billion (July 2025)",
          "Muheira, Reem Island: 475 apartments sold out on launch day, about AED 1 billion (May 2025)",
          "Maysan phase one, Reem Island: sold out within a few hours (October 2024)",
        ],
      },
      {
        h: "What that means for buyers",
        p: [
          "When a launch sells out in hours, the people who are ready on day one are the ones who get a place. Being on a waitlist, knowing your budget and layout, and understanding the payment plan in advance all help.",
          "This is general information, not financial advice. Prices, availability and payment plans are set by the developer and can change.",
        ],
      },
      {
        h: "How to be ready",
        list: [
          "Join the waitlist so we can tell you as soon as we hear of released units or a new launch",
          "Decide your budget, bedrooms and whether you are buying to live or to invest",
          "Learn how a plan like 40/60 works, with a small amount on reservation and most of the price at handover",
          "Ask us about the official registration steps so nothing delays you on launch day",
        ],
      },
    ],
    faqs: [
      { q: "When is the next AlMarkaz ADGM launch?", a: "We are not aware of an announced date. We will update this page and contact waitlist members when Modon announces one." },
      { q: "Will there be more Equinox Residences?", a: "No further Equinox Residences release has been announced that we know of. Join the waitlist and we will contact you if that changes." },
      { q: "How do I hear first?", a: "Join the waitlist on this website. This site is independent and is not operated by Modon." },
      { q: "Does Modon usually sell out its launches?", a: "Modon's recent launches, including Equinox Residences, Bashayer and Tara Park, were announced as sold out within hours or days." },
    ],
  },
};

const ar: Record<ArticleKey, Article> = {
  soldOut: {
    path: ARTICLE_PATHS.soldOut,
    meta: {
      title: "نفاد إكوينوكس ريزيدنسز | ماذا بعد؟",
      description: "نفدت جميع شقق إكوينوكس ريزيدنسز أبوظبي البالغ عددها 225 خلال ساعات في 15 ديسمبر 2026 (نحو مليار درهم). الحقائق وأسعار الإطلاق وقائمة الانتظار.",
    },
    kicker: "أخبار · 15 ديسمبر 2026",
    title: "نفاد إكوينوكس ريزيدنسز أبوظبي: ماذا بعد؟",
    lead: "أعلنت مدن أن جميع الشقق البالغ عددها 225 نفدت خلال ساعات قليلة من طرحها للبيع. إليك الحقائق، وماذا يعني ذلك، وكيف تكون أول من يعرف بأي وحدات تُطرح لاحقًا وبالإطلاقات القادمة.",
    published: "2026-12-15",
    modified: "2026-12-15",
    blocks: [
      {
        h: "ماذا حدث",
        p: [
          "في 15 ديسمبر 2026 أعلنت مدن نفاد إكوينوكس ريزيدنسز أبوظبي في المركز ADGM. بيعت جميع الشقق البالغ عددها 225 خلال ساعات قليلة من طرحها للبيع، بمبيعات تقارب مليار درهم.",
          "تُعد إكوينوكس ريزيدنسز أول إطلاق سكني في المركز ADGM، حي مدن الواقع على الواجهة البحرية بمساحة 1.3 مليون م² بجوار برجي L'IMAD التوأمين، وترتبط الشقق بفندق إكوينوكس أبوظبي.",
        ],
      },
      {
        h: "الإطلاق بالأرقام",
        list: [
          "225 شقة نفدت خلال ساعات",
          "مبيعات تقارب مليار درهم",
          "تصاميم بغرفة وغرفتين نوم: ميريديان (غرفة نوم)، وسولستيس وأورورا (غرفتان)",
          "أسعار الإطلاق من 3.1 مليون درهم (ميريديان) و4.9 مليون (سولستيس) و6.1 مليون (أورورا)",
          "خطة دفع 40/60 بدفعة 5% عند الحجز",
          "التسليم في سبتمبر 2030",
        ],
      },
      {
        h: "لماذا نفدت بهذه السرعة",
        p: [
          "هذا رأينا استنادًا إلى الحقائق أعلاه. جمعت إكوينوكس ريزيدنسز بين علامة معروفة في العافية وارتباط بفندق، وحي جديد يضم أكثر من 14,000 منزل وأكثر من 2,000 مقر رئيسي، وسعر دخول يبدأ من 3.1 مليون درهم، وخطة دفع تطلب 5% عند الحجز. كما تأتي بعد سلسلة من عمليات النفاد السريعة لمشاريع مدن، منها تارا بارك في جزيرة الريم والمرحلة الأخيرة من بشاير في جزيرة الحديريات عام 2026.",
        ],
      },
      {
        h: "ماذا يعني ذلك إن فاتتك الفرصة",
        p: [
          "لا توجد حاليًا وحدات معروضة للبيع من المطوّر، ولا توجد أسعار حالية يمكن ذكرها. أسعار الإطلاق أعلاه للاطلاع فقط وقد لا تنطبق على أي وحدة تتوفر لاحقًا.",
          "قد تعود الشقق إلى السوق عبر وحدات يطرحها المطوّر أو عبر إعادة البيع من الملاك. لا يوجد ضمان لأي منهما، وتُحدَّد الأسعار والشروط والقواعد وقت ذلك.",
          "هذا الموقع مستقل ولا تديره مدن، ولا يمكننا حجز وحدة لك. الانضمام إلى قائمة الانتظار يتيح لنا التواصل معك إذا علمنا بوحدات مطروحة أو معاد بيعها، وبالإطلاقات القادمة.",
        ],
      },
      {
        h: "ماذا تفعل الآن",
        list: [
          "انضم إلى قائمة الانتظار لنتواصل معك أولًا",
          "حدّد ميزانيتك وتصميم الشقة (غرفة أو غرفتان) وهل تشتري للسكن أم للاستثمار",
          "اطّلع على الإطلاقات القادمة في المركز ADGM ومن مدن",
          "راجع تصاميم إكوينوكس ريزيدنسز ومخططاتها وموقع الحي",
        ],
      },
    ],
    faqs: [
      { q: "هل نفدت إكوينوكس ريزيدنسز أبوظبي؟", a: "نعم. أعلنت مدن في 15 ديسمبر 2026 أن جميع الشقق البالغ عددها 225 نفدت خلال ساعات قليلة من طرحها للبيع." },
      { q: "كم كان عدد الشقق؟", a: "225 شقة بتصاميم غرفة وغرفتين نوم (ميريديان وسولستيس وأورورا)." },
      { q: "ما كانت أسعار الإطلاق؟", a: "من 3.1 مليون درهم لميريديان (غرفة نوم) و4.9 مليون لسولستيس (غرفتان) و6.1 مليون لأورورا (غرفتان). كانت هذه أسعار إطلاق وليست عروضًا حالية." },
      { q: "هل ما زال بإمكاني شراء شقة في إكوينوكس ريزيدنسز؟", a: "ليس من المطوّر حاليًا. قد تتوفر وحدة إذا طُرحت أو أُعيد بيعها، لكن ذلك غير مضمون. انضم إلى قائمة الانتظار وسنتواصل معك إذا علمنا بإحداها." },
      { q: "متى موعد التسليم؟", a: "سبتمبر 2030 بحسب تفاصيل الإطلاق." },
    ],
  },
  nextLaunches: {
    path: ARTICLE_PATHS.nextLaunches,
    meta: {
      title: "الإطلاقات القادمة في المركز ADGM ومن مدن",
      description: "لم يُعلن بعد موعد الإطلاق القادم في المركز ADGM. ما نعرفه عن الحي وسجل مدن في النفاد السريع، وكيف تنضم إلى قائمة الانتظار لتعرف أولًا.",
    },
    kicker: "دليل · آخر تحديث 15 ديسمبر 2026",
    title: "الإطلاقات القادمة في المركز ADGM ومن مدن",
    lead: "نفدت إكوينوكس ريزيدنسز خلال ساعات. إليك ما هو معروف عما سيأتي بعدها، وسجل مدن في النفاد السريع، وكيف تستعد.",
    published: "2026-12-15",
    modified: "2026-12-15",
    blocks: [
      {
        h: "أين تقف الأمور",
        p: [
          "حتى 15 ديسمبر 2026 لا نعلم بموعد أو تفاصيل معلنة للإطلاق السكني القادم في المركز ADGM. سنحدّث هذه الصفحة عندما تعلن مدن عن أحدها.",
          "لا ننشر الشائعات. إذا رأيت مواعيد أو أسعارًا لإطلاق جديد في مكان آخر، فتحقق منها من إعلانات مدن الرسمية.",
        ],
      },
      {
        h: "ما هو المركز ADGM",
        list: [
          "حي على الواجهة البحرية بمساحة 1.3 مليون م² في أبوظبي",
          "أكثر من 14,000 منزل وأكثر من 50,000 ساكن",
          "أكثر من 2,000 مقر رئيسي وأكثر من 40,000 موظف",
          "مرسى بـ 70 رصيفًا وواجهة بحرية بطول 6 كم ومحطة قطار خاصة",
          "يتوسطه برجا L'IMAD التوأمان، وتُعد إكوينوكس ريزيدنسز أول إطلاق سكني فيه",
        ],
      },
      {
        h: "إطلاقات مدن الأخيرة وعمليات النفاد",
        p: ["نفدت إطلاقات مدن الأخيرة عادةً خلال ساعات أو أيام، بحسب إعلاناتها الرسمية:"],
        list: [
          "إكوينوكس ريزيدنسز أبوظبي، المركز ADGM: نفاد 225 شقة خلال ساعات، نحو مليار درهم (ديسمبر 2026)",
          "المرحلة الأخيرة من بشاير، جزيرة الحديريات: نفدت خلال يوم واحد، نحو 1.25 مليار درهم (يوليو 2026)",
          "تارا بارك، جزيرة الريم: نفدت، بمبيعات تقارب ملياري درهم (أبريل 2026)",
          "قطع وديم، جزيرة الحديريات: نفدت خلال 72 ساعة، 5.5 مليار درهم (يوليو 2025)",
          "مهيرة، جزيرة الريم: نفاد 475 شقة في يوم الإطلاق، نحو مليار درهم (مايو 2025)",
          "ميسان المرحلة الأولى، جزيرة الريم: نفدت خلال ساعات قليلة (أكتوبر 2024)",
        ],
      },
      {
        h: "ماذا يعني ذلك للمشترين",
        p: [
          "عندما ينفد إطلاق خلال ساعات، يحصل على مكان من كان جاهزًا منذ اليوم الأول. يساعدك أن تكون في قائمة انتظار، وأن تعرف ميزانيتك وتصميمك المفضل، وأن تفهم خطة الدفع مسبقًا.",
          "هذه معلومات عامة وليست نصيحة مالية. الأسعار والتوافر وخطط الدفع يحددها المطوّر وقد تتغير.",
        ],
      },
      {
        h: "كيف تستعد",
        list: [
          "انضم إلى قائمة الانتظار لنخبرك فور علمنا بوحدات مطروحة أو بإطلاق جديد",
          "حدّد ميزانيتك وعدد الغرف وهل تشتري للسكن أم للاستثمار",
          "تعرّف على آلية خطة مثل 40/60، بدفعة صغيرة عند الحجز ومعظم السعر عند التسليم",
          "اسألنا عن خطوات التسجيل الرسمية حتى لا يؤخرك شيء يوم الإطلاق",
        ],
      },
    ],
    faqs: [
      { q: "متى الإطلاق القادم في المركز ADGM؟", a: "لا نعلم بموعد معلن. سنحدّث هذه الصفحة ونتواصل مع أعضاء قائمة الانتظار عندما تعلن مدن عن موعد." },
      { q: "هل ستكون هناك مراحل أخرى من إكوينوكس ريزيدنسز؟", a: "لم يُعلن عن أي مرحلة أخرى من إكوينوكس ريزيدنسز على حد علمنا. انضم إلى قائمة الانتظار وسنتواصل معك إذا تغير ذلك." },
      { q: "كيف أكون أول من يعرف؟", a: "انضم إلى قائمة الانتظار في هذا الموقع. الموقع مستقل ولا تديره مدن." },
      { q: "هل تنفد إطلاقات مدن عادةً؟", a: "أُعلن نفاد إطلاقات مدن الأخيرة، ومنها إكوينوكس ريزيدنسز وبشاير وتارا بارك، خلال ساعات أو أيام." },
    ],
  },
};

export const articles: Record<Lang, Record<ArticleKey, Article>> = { en, ar };
