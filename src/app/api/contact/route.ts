import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const message = String(body?.message ?? "").trim();
    const intent = String(body?.intent ?? "General Inquiry").trim();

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

    // Optional Resend integration if RESEND_API_KEY is configured in deployment
    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: ["sreephaneesha2005@gmail.com"],
          reply_to: email,
          subject: `[Portfolio · ${intent}] Message from ${name}`,
          text: `From: ${name} <${email}>\nTopic: ${intent}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          { ok: false, fallback: true, error: "Mail relay unavailable — please use the direct email link." },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, mode: "resend" });
    }

    // Graceful demo / local confirmation with direct email handoff option
    return NextResponse.json({
      ok: true,
      mode: "logged",
      message: "Message captured! Set RESEND_API_KEY in Vercel to deliver directly to inbox.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
