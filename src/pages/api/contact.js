// Emails contact form submissions through Resend (https://resend.com).
// Needs RESEND_API_KEY in the environment.
const TO = "ronielo86@gmail.com";
// Resend's shared sender; it can only deliver to the Resend account's own email.
const FROM = "Portfolio Contact <onboarding@resend.dev>";

const LIMITS = { name: 100, phone: 40, email: 200, subject: 150, message: 5000 };

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};

  // Hidden field that only bots fill in: accept and drop.
  if (body.leave_blank) return res.status(200).json({ ok: true });

  const data = {};
  for (const [field, max] of Object.entries(LIMITS)) {
    const value = typeof body[field] === "string" ? body[field].trim() : "";
    if (value.length > max) {
      return res.status(400).json({ error: `Your ${field} is too long.` });
    }
    data[field] = value;
  }
  // Keep single-line fields on a single line.
  for (const field of ["name", "phone", "subject"]) {
    data[field] = data[field].replace(/\s+/g, " ");
  }

  if (!data.name || !data.message) {
    return res.status(400).json({ error: "Please add your name and a message." });
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(data.email)) {
    return res.status(400).json({ error: "Please enter a valid email address." });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return res.status(500).json({ error: "Your message could not be sent." });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        reply_to: data.email,
        subject: `Portfolio: ${data.subject || `message from ${data.name}`}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\n\n${data.message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      throw new Error(`Resend ${response.status}: ${await response.text()}`);
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Contact form:", error);
    return res.status(502).json({ error: "Your message could not be sent." });
  }
}
