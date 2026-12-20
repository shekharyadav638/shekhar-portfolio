import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { profile } from "@/data/profile";

/**
 * POST /api/contact — validates, rate-limits, then emails the message via Resend.
 * Env: RESEND_API_KEY (required in production), CONTACT_TO, CONTACT_FROM.
 */

// Best-effort in-memory rate limit (per server instance): 5 messages / 10 min / IP.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, { count: number; reset: number }>();

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > LIMIT;
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) {
    return Response.json(
      { error: "Too many messages — please try again in a few minutes." },
      { status: 429 },
    );
  }

  const text = await request.text();
  if (text.length > 20_000) return Response.json({ error: "Message too large." }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Invalid input." }, { status: 400 });
  }
  const { name, email, message, company } = parsed.data;

  // Honeypot filled → pretend success so bots learn nothing.
  if (company) return Response.json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY not set — message logged instead of sent:", {
        name,
        email,
        message,
      });
      return Response.json({ ok: true, dev: true });
    }
    console.error("[contact] RESEND_API_KEY is not configured");
    return Response.json(
      { error: "The contact form isn't available right now. Please email me directly." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
    to: process.env.CONTACT_TO || profile.email,
    replyTo: email,
    subject: `New message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    html: `<div style="font-family:system-ui,sans-serif;line-height:1.6;color:#111">
      <h2 style="margin:0 0 12px">New portfolio message</h2>
      <p><strong>Name:</strong> ${escape(name)}<br/><strong>Email:</strong> ${escape(email)}</p>
      <p style="white-space:pre-wrap">${escape(message)}</p>
    </div>`,
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return Response.json(
      { error: "Couldn't send right now. Please try again or email me directly." },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
