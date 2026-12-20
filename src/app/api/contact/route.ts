import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const message = String(body?.message ?? "").trim();
    const intent = String(body?.intent ?? "Portfolio Inquiry").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Please complete your name, email, and message." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          ok: false,
          error: "Email service is not configured yet. Please email sreephaneesha2005@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const fromAddress =
      process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio <onboarding@resend.dev>";
    const toAddress =
      process.env.CONTACT_TO_EMAIL?.trim() || "kanugovisreephaneesha@gmail.com";

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeIntent = escapeHtml(intent);
    const safeMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: email,
      subject: `[Portfolio · ${intent}] Message from ${name}`,
      text: `From: ${name} <${email}>\nTopic: ${intent}\n\n${message}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #171614; background: #faf9f6; padding: 32px;">
          <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e2db; border-top: 4px solid #7e1f2f; padding: 28px;">
            <p style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #7e1f2f; margin: 0 0 8px;">${safeIntent}</p>
            <h2 style="font-size: 20px; font-weight: 600; margin: 0 0 18px;">New message from ${safeName}</h2>
            <p style="font-size: 13px; color: #5f5c55; margin: 0 0 16px;">Reply-To: <a href="mailto:${safeEmail}" style="color: #7e1f2f;">${safeEmail}</a></p>
            <div style="font-size: 14px; line-height: 1.65; color: #171614; border-top: 1px solid #e5e2db; padding-top: 16px;">
              ${safeMessage}
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("[contact/resend] send failed:", error);
      return NextResponse.json(
        {
          ok: false,
          error: error.message || "Unable to send email right now. Please try again or email directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error("[contact/resend] unexpected error:", err);
    return NextResponse.json(
      { ok: false, error: "Invalid request or mail relay error." },
      { status: 500 }
    );
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
