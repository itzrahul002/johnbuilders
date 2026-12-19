/**
 * John Builders – contact form mailer (Vercel serverless function)
 * POST /api/send-mail  ->  sends the enquiry by Gmail SMTP (App Password).
 * All settings come from environment variables (Vercel: Project -> Settings ->
 * Environment Variables; locally: .env). See .env.example.
 * Response: {"ok":true} or {"ok":false,"error":"<code>"}
 */
const nodemailer = require("nodemailer");

const env = (k, d = "") => (process.env[k] ?? d).toString().trim();

// Best-effort rate limit (per warm function instance; resets on cold start).
const hits = new Map();

function clean(v, max) {
  return String(v ?? "")
    .replace(/\r\n?/g, "\n")
    .replace(/[^\P{C}\n]/gu, "") // drop control characters except newline
    .trim()
    .slice(0, max);
}
const oneLine = (v) => v.replace(/\s+/g, " ").trim();

function send(res, status, data) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.status(status).send(JSON.stringify(data));
}

function readBody(req) {
  const b = req.body;
  if (b && typeof b === "object") return b;
  if (typeof b === "string") return Object.fromEntries(new URLSearchParams(b));
  return {};
}

module.exports = async function handler(req, res) {
  const user = env("SMTP_USER"), pass = env("SMTP_PASS").replace(/\s+/g, "");
  if (!user || !pass || pass.startsWith("PUT-")) return send(res, 503, { ok: false, error: "not_configured" });

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { ok: false, error: "method" });
  }

  // Only accept requests from our own pages: same host as this deployment, or an allowed host.
  const origin = req.headers.origin || req.headers.referer || "";
  let originHost = "";
  try { originHost = new URL(origin).hostname.toLowerCase(); } catch { /* empty */ }
  const selfHost = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(":")[0].toLowerCase();
  const allowed = env("ALLOWED_HOSTS", "johnbuilders.com,www.johnbuilders.com,localhost,127.0.0.1")
    .split(",").map((h) => h.trim().toLowerCase()).filter(Boolean);
  if (!originHost || (originHost !== selfHost && !allowed.includes(originHost))) {
    return send(res, 403, { ok: false, error: "origin" });
  }

  const body = readBody(req);

  // Honeypot: hidden field real visitors never fill in. Pretend success to bots.
  if (String(body.website ?? "").trim() !== "") return send(res, 200, { ok: true });

  // Rate limit per IP.
  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim();
  const limit = parseInt(env("MAX_PER_HOUR", "5"), 10) || 5;
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => t > now - 3600_000);
  if (recent.length >= limit) return send(res, 429, { ok: false, error: "rate_limit" });

  // Validate.
  const name = oneLine(clean(body.name, 80));
  const phone = oneLine(clean(body.phone, 20));
  const place = oneLine(clean(body.place, 80));
  const service = oneLine(clean(body.service, 80));
  const message = clean(body.message, 2000);
  const lang = clean(body.lang, 2) === "ta" ? "ta" : "en";
  const digits = phone.replace(/\D/g, "");
  if (!name || digits.length < 10 || digits.length > 13 || !/^[0-9+\-\s()]+$/.test(phone)) {
    return send(res, 422, { ok: false, error: "invalid" });
  }

  const text = [
    "New enquiry from the John Builders website",
    "",
    `Name:     ${name}`,
    `Phone:    ${phone}`,
    `Place:    ${place || "-"}`,
    `Service:  ${service || "-"}`,
    `Language: ${lang === "ta" ? "Tamil" : "English"}`,
    "",
    "Message:",
    message || "-",
    "",
    "--",
    `Sent ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC from ${originHost}`,
    `Reply by phone or WhatsApp: ${phone}`,
  ].join("\n");

  const port = parseInt(env("SMTP_PORT", "587"), 10);
  const secureMode = env("SMTP_SECURE", port === 465 ? "ssl" : "tls");
  const transporter = nodemailer.createTransport({
    host: env("SMTP_HOST", "smtp.gmail.com"),
    port,
    secure: secureMode === "ssl",
    requireTLS: secureMode === "tls",
    ignoreTLS: secureMode === "none", // local testing only
    auth: { user, pass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });

  try {
    await transporter.sendMail({
      from: { name: "John Builders Website", address: user },
      to: env("MAIL_TO", user),
      subject: `New website enquiry – ${name}`,
      text,
    });
  } catch (e) {
    console.error("[John Builders mail]", e && e.message); // visible in Vercel logs only
    return send(res, 502, { ok: false, error: "send_failed" });
  }

  recent.push(now);
  hits.set(ip, recent);
  return send(res, 200, { ok: true });
};
