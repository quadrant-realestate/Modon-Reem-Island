import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { validate, normalisePhone, type EnquiryInput } from "@/lib/enquiry";
import { renderEnquiryEmail } from "@/lib/email-template";

export const runtime = "nodejs";

// Best-effort per-instance rate limit (use a shared store such as Upstash for strict global limits).
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60_000;
const MAX_HITS = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_HITS;
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Turnstile is optional
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const data = (await res.json()) as { success?: boolean };
  return !!data.success;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Spam traps: honeypot must be empty; form must have been open for at least 3 seconds.
  const elapsed = Date.now() - Number(body.startedAt ?? 0);
  if (body.website || !(elapsed > 3000 && elapsed < 6 * 3600_000)) {
    // Respond as success so bots learn nothing.
    return NextResponse.json({ ok: true });
  }

  const input: EnquiryInput = {
    name: String(body.name ?? ""),
    email: String(body.email ?? ""),
    phone: String(body.phone ?? ""),
    country: String(body.country ?? ""),
    profile: String(body.profile ?? ""),
    unit: String(body.unit ?? ""),
    budget: String(body.budget ?? ""),
    message: String(body.message ?? ""),
    consent: body.consent === true,
  };
  const errors = validate(input);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", errors }, { status: 422 });
  }

  if (!(await verifyTurnstile(typeof body.turnstileToken === "string" ? body.turnstileToken : undefined, ip))) {
    return NextResponse.json({ ok: false, error: "Spam check failed. Please refresh and try again." }, { status: 400 });
  }

  const phone = normalisePhone(input.phone);
  const subject = `[Equinox Residences] New ${input.profile.toLowerCase()} enquiry: ${input.name.trim()}`;
  const { html, text } = renderEnquiryEmail({
    name: input.name,
    email: input.email.trim(),
    phone,
    country: input.country,
    profile: input.profile,
    unit: input.unit,
    budget: input.budget,
    message: input.message,
    ip,
    submittedAt: new Date(),
  });

  const to = (process.env.ENQUIRY_TO_EMAIL ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const from = process.env.ENQUIRY_FROM_EMAIL || smtpUser;

  const smtpReady = !!(smtpHost && smtpUser && smtpPass && from && to.length);

  if (!smtpReady) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[enquiry:dev - email not configured, logging only]\n" + text);
      return NextResponse.json({ ok: true });
    }
    console.error("Enquiry email not configured: set SMTP_HOST, SMTP_USER, SMTP_PASS and ENQUIRY_TO_EMAIL");
    return NextResponse.json({ ok: false, error: "Our enquiry service is temporarily unavailable. Please try again later." }, { status: 503 });
  }

  try {
    const port = Number(process.env.SMTP_PORT || 587);
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      // Port 465 uses implicit TLS; 587/25 upgrade with STARTTLS.
      secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
      auth: { user: smtpUser, pass: smtpPass },
      connectionTimeout: 15_000,
      greetingTimeout: 15_000,
      socketTimeout: 20_000,
    });
    await transporter.sendMail({
      from: from!,
      to,
      replyTo: input.email.trim(),
      subject: subject.replace(/[\r\n]+/g, " "),
      text,
      html,
    });
  } catch (err) {
    console.error("Enquiry email failed", err);
    return NextResponse.json({ ok: false, error: "We could not send your enquiry. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
