import { NextResponse } from "next/server";
import { validate, normalisePhone, type EnquiryInput } from "@/lib/enquiry";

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

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ENTITIES[c]);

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
  const subject = `New Modon Reem Island enquiry: ${input.name.trim()} (${input.profile})`;
  const rows: [string, string][] = [
    ["Name", input.name.trim()], ["Email", input.email.trim()], ["Phone", phone],
    ["Country", input.country], ["Buyer / Investor", input.profile],
    ["Message", input.message.trim() || "-"], ["Consent given", "Yes"],
    ["Submitted", new Date().toISOString()], ["IP", ip],
  ];
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;

  if (!key || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[enquiry:dev - email not configured, logging only]\n" + text);
      return NextResponse.json({ ok: true });
    }
    console.error("Enquiry email not configured: set RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL");
    return NextResponse.json({ ok: false, error: "Our enquiry service is temporarily unavailable. Please try again later." }, { status: 503 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: to.split(",").map((s) => s.trim()), reply_to: input.email.trim(), subject, html, text,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return NextResponse.json({ ok: false, error: "We could not send your enquiry. Please try again." }, { status: 502 });
    }
  } catch (err) {
    console.error("Resend request failed", err);
    return NextResponse.json({ ok: false, error: "We could not send your enquiry. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
