// Emails contact form submissions through Resend (https://resend.com).
// Needs RESEND_API_KEY in the environment.
import { site } from "@/lib/site";

// Resend's shared sender; it can only deliver to the Resend account's own email.
const FROM = "Portfolio Contact <onboarding@resend.dev>";
const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 } as const;
type Field = keyof typeof LIMITS;

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const parsed: unknown = await request.json().catch(() => null);
  const body = (parsed && typeof parsed === "object" ? parsed : {}) as Record<string, unknown>;

  // Hidden field that only bots fill in: accept and drop.
  if (body.leave_blank) return Response.json({ ok: true });

  const data = {} as Record<Field, string>;
  for (const field of Object.keys(LIMITS) as Field[]) {
    const raw = body[field];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (value.length > LIMITS[field]) return fail(`Your ${field} is too long.`, 400);
    // Keep single-line fields on a single line.
    data[field] = field === "message" ? value : value.replace(/\s+/g, " ");
  }

  if (!data.name || !data.message) return fail("Please add your name and a message.", 400);
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(data.email)) {
    return fail("Please enter a valid email address.", 400);
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return fail("Your message could not be sent.", 500);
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
        to: [site.email],
        reply_to: data.email,
        subject: `Portfolio: ${data.subject || `message from ${data.name}`}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Resend ${response.status}: ${await response.text()}`);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form:", error);
    return fail("Your message could not be sent.", 502);
  }
}
