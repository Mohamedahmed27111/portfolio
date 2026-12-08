import { siteEmail } from "@/lib/site";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return Response.json({ message: "Invalid request body." }, { status: 400 });
  }

  if (typeof payload.website === "string" && payload.website.trim()) {
    return Response.json({ ok: true });
  }

  const { name, email, message } = payload;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return Response.json({ message: "Complete all fields before sending." }, { status: 400 });
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  if (!trimmedName || trimmedName.length > 100) {
    return Response.json({ message: "Enter a name of 1 to 100 characters." }, { status: 400 });
  }
  if (!emailPattern.test(trimmedEmail) || trimmedEmail.length > 200) {
    return Response.json({ message: "Enter a valid email address." }, { status: 400 });
  }
  if (trimmedMessage.length < 10 || trimmedMessage.length > 2000) {
    return Response.json({ message: "Write a message between 10 and 2,000 characters." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ fallback: true }, { status: 503 });
  }

  const safeName = trimmedName.replace(/[\r\n]+/g, " ");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Mohamed Ahmed Portfolio <onboarding@resend.dev>",
        to: [siteEmail],
        reply_to: trimmedEmail,
        subject: `Portfolio contact from ${safeName}`,
        text: `Name: ${safeName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Resend rejected a portfolio contact message.", response.status);
      return Response.json(
        { message: "Your message could not be sent. Please try again or email me directly." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error(
      "Resend request failed.",
      error instanceof Error ? error.message : "Unknown error"
    );
    return Response.json(
      { message: "The contact service is unavailable. Please try again or email me directly." },
      { status: 502 }
    );
  }
}
