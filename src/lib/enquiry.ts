export const COUNTRIES = [
  "United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman", "Egypt", "Jordan", "Lebanon",
  "United Kingdom", "Ireland", "Germany", "France", "Switzerland", "Italy", "Spain", "Netherlands", "Russia",
  "Ukraine", "Kazakhstan", "Turkey", "India", "Pakistan", "Bangladesh", "Sri Lanka", "China", "Hong Kong",
  "Singapore", "Malaysia", "Japan", "South Korea", "Australia", "New Zealand", "South Africa", "Nigeria",
  "Kenya", "United States", "Canada", "Brazil", "Other",
] as const;

export const PROFILES = ["Buyer", "Investor", "Both"] as const;

// Optional qualifiers. Empty string means "not answered".
export const UNITS = ["Meridian (1 bedroom)", "Solstice (2 bedroom)", "Aurora (2 bedroom)", "Not sure yet"] as const;
export const BUDGETS = ["Up to AED 3.5M", "AED 3.5M to 5M", "AED 5M to 7M", "Above AED 7M", "Not sure yet"] as const;

export type EnquiryInput = {
  name: string;
  email: string;
  phone: string;
  country: string;
  profile: string;
  unit: string;
  budget: string;
  message: string;
  consent: boolean;
};

export type FieldErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Accepts international numbers: optional +/00 prefix, 7-15 digits, common separators. */
export function normalisePhone(raw: string): string {
  return raw.replace(/[\s().-]/g, "").replace(/^00/, "+");
}

export function validate(i: EnquiryInput): FieldErrors {
  const e: FieldErrors = {};
  const name = i.name.trim();
  if (name.length < 2 || name.length > 100) e.name = "Please enter your full name.";
  if (!EMAIL_RE.test(i.email.trim()) || i.email.length > 254) e.email = "Please enter a valid email address.";
  if (!/^\+?[0-9]{7,15}$/.test(normalisePhone(i.phone))) e.phone = "Please enter a valid phone number including country code.";
  if (!(COUNTRIES as readonly string[]).includes(i.country)) e.country = "Please select your country.";
  if (!(PROFILES as readonly string[]).includes(i.profile)) e.profile = "Please select an option.";
  if (i.unit && !(UNITS as readonly string[]).includes(i.unit)) e.unit = "Please choose one of the listed options.";
  if (i.budget && !(BUDGETS as readonly string[]).includes(i.budget)) e.budget = "Please choose one of the listed options.";
  if (i.message.length > 2000) e.message = "Message must be under 2000 characters.";
  if (!i.consent) e.consent = "Please accept the privacy notice to continue.";
  return e;
}
