/**
 * Branded HTML email for new enquiries. Email clients ignore most modern CSS, so this uses
 * table layout and inline styles only, with web-safe fonts (Georgia for headings).
 */

export type EnquiryEmail = {
  name: string;
  email: string;
  phone: string; // already normalised, e.g. +971501234567
  country: string;
  profile: string;
  unit: string;
  budget: string;
  message: string;
  ip: string;
  submittedAt: Date;
};

const SITE_NAME = "EQUINOX RESIDENCES";
const SITE_URL = "https://almarkaz.quadrant.ae";

const GOLD = "#c9b48a";
const GOLD_DEEP = "#8a7140";
const BLACK = "#0d0d0f";
const SAND = "#f4efe6";
const LINE = "#e6dcc8";
const INK = "#1b1a18";
const MUTED = "#6f6b64";

const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ENTITIES[c]);

const SERIF = "Georgia,'Times New Roman',serif";
const SANS = "-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";

function row(label: string, valueHtml: string) {
  return `<tr>
    <td style="padding:16px 0;border-bottom:1px solid ${LINE};width:132px;vertical-align:top;font:600 11px ${SANS};letter-spacing:1.6px;text-transform:uppercase;color:${MUTED}">${label}</td>
    <td style="padding:16px 0;border-bottom:1px solid ${LINE};vertical-align:top;font:15px/1.5 ${SANS};color:${INK}">${valueHtml}</td>
  </tr>`;
}

function button(href: string, label: string, primary: boolean) {
  const bg = primary ? GOLD : "#ffffff";
  const color = primary ? BLACK : INK;
  const border = primary ? GOLD : "#cfc3a8";
  return `<a href="${href}" style="display:inline-block;margin:0 8px 10px 0;padding:13px 22px;background:${bg};color:${color};border:1px solid ${border};font:600 11px ${SANS};letter-spacing:1.8px;text-transform:uppercase;text-decoration:none">${label}</a>`;
}

export function renderEnquiryEmail(e: EnquiryEmail): { html: string; text: string } {
  const when = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Dubai",
  }).format(e.submittedAt);

  const digits = e.phone.replace(/\D/g, "");
  const firstName = esc(e.name.trim().split(/\s+/)[0] || "the enquirer");
  const message = e.message.trim();
  const preheader = `New ${e.profile.toLowerCase()} enquiry from ${e.name.trim()} (${e.country}).`;

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><title>New enquiry: ${esc(e.name.trim())}</title></head>
<body style="margin:0;padding:0;background:${SAND}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${SAND}">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${SAND}"><tr><td align="center" style="padding:32px 14px">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border:1px solid ${LINE}">

    <!-- Brand bar -->
    <tr><td style="background:${BLACK};padding:30px 36px 26px" align="left">
      <div style="font:600 13px ${SANS};letter-spacing:5px;color:#ffffff">${SITE_NAME}</div>
      <div style="margin-top:6px;font:11px ${SANS};letter-spacing:3px;color:${GOLD}">EQUINOX RESIDENCES ENQUIRIES</div>
    </td></tr>
    <tr><td style="height:3px;background:${GOLD};line-height:3px;font-size:3px">&nbsp;</td></tr>

    <!-- Headline -->
    <tr><td style="padding:40px 36px 8px">
      <div style="display:inline-block;padding:6px 12px;border:1px solid ${GOLD};font:600 10px ${SANS};letter-spacing:2.4px;color:${GOLD_DEEP}">NEW ENQUIRY</div>
      <h1 style="margin:18px 0 8px;font:400 34px/1.15 ${SERIF};color:${INK}">${esc(e.name.trim())}</h1>
      <div style="font:14px/1.6 ${SANS};color:${MUTED}">
        <span style="display:inline-block;padding:4px 12px;background:${BLACK};color:${GOLD};font:600 10px ${SANS};letter-spacing:2px;text-transform:uppercase">${esc(e.profile)}</span>
        &nbsp; ${esc(e.country)} &nbsp;·&nbsp; ${esc(when)} (Dubai)
      </div>
    </td></tr>

    <!-- Actions -->
    <tr><td style="padding:22px 36px 6px">
      ${button(`mailto:${esc(e.email)}`, `Reply to ${firstName}`, true)}
      ${button(`tel:${esc(e.phone)}`, "Call", false)}
      ${digits ? button(`https://wa.me/${digits}`, "WhatsApp", false) : ""}
    </td></tr>

    <!-- Details card -->
    <tr><td style="padding:18px 36px 8px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:2px solid ${INK}">
        ${row("Email", `<a href="mailto:${esc(e.email)}" style="color:${GOLD_DEEP};text-decoration:none">${esc(e.email)}</a>`)}
        ${row("Phone", `<a href="tel:${esc(e.phone)}" style="color:${GOLD_DEEP};text-decoration:none">${esc(e.phone)}</a>`)}
        ${row("Country", esc(e.country))}
        ${row("Interested as", esc(e.profile))}
        ${row("Residence", e.unit ? esc(e.unit) : `<span style="color:${MUTED}">Not stated</span>`)}
        ${row("Budget", e.budget ? esc(e.budget) : `<span style="color:${MUTED}">Not stated</span>`)}
      </table>
    </td></tr>

    <!-- Message -->
    <tr><td style="padding:22px 36px 12px">
      <div style="font:600 11px ${SANS};letter-spacing:1.6px;text-transform:uppercase;color:${MUTED};margin-bottom:10px">Message</div>
      <div style="background:${SAND};padding:20px 22px;font:15px/1.7 ${SANS};color:${INK};white-space:pre-wrap">${message ? esc(message) : `<span style="color:${MUTED}">No message left.</span>`}</div>
    </td></tr>

    <!-- Reply hint -->
    <tr><td style="padding:14px 36px 34px;font:13px/1.6 ${SANS};color:${MUTED}">
      Replying to this email goes straight to ${esc(e.name.trim())}. The enquirer agreed to be contacted about this project.
    </td></tr>

    <!-- Footer -->
    <tr><td style="background:${BLACK};padding:24px 36px" align="left">
      <div style="font:600 12px ${SANS};letter-spacing:4px;color:#ffffff">${SITE_NAME}</div>
      <div style="margin-top:8px;font:12px/1.7 ${SANS};color:#b9b4a9">
        Sent from <a href="${SITE_URL}" style="color:${GOLD};text-decoration:none">almarkaz.quadrant.ae</a><br>
        Received ${esc(when)} (Dubai time) · IP ${esc(e.ip)}
      </div>
    </td></tr>
  </table>
  <div style="max-width:640px;margin-top:14px;font:11px/1.6 ${SANS};color:${MUTED}" align="center">
    This is an automated notification from the Equinox Residences website.
  </div>
</td></tr></table>
</body></html>`;

  const text = [
    `${SITE_NAME} — NEW ENQUIRY`,
    "",
    `Name: ${e.name.trim()}`,
    `Interested as: ${e.profile}`,
    `Residence: ${e.unit || "not stated"}`,
    `Budget: ${e.budget || "not stated"}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone}`,
    `Country: ${e.country}`,
    "",
    "Message:",
    message || "(no message)",
    "",
    `Received: ${when} (Dubai time)`,
    `Source: ${SITE_URL}  ·  IP ${e.ip}`,
    "Reply to this email to answer the enquirer directly.",
  ].join("\n");

  return { html, text };
}
