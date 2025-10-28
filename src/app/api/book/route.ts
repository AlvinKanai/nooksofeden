import { NextResponse } from "next/server";
import { z } from "zod";
import { render } from "@react-email/render";
import { getTransporter } from "@/lib/mailer";
import NookBookingEmail from "@/components/emails/NookBookingEmail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FormSchema = z.object({
  name: z.string().min(5),
  email: z.string().email(),
  phone: z.string().min(10),
  nook: z.string().min(1),
  date: z.string().or(z.date().transform((d) => d.toISOString())),
  timeFrom: z.string(),
  timeTo: z.string(),
  message: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = FormSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid form data",
          issues: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const toEmail = process.env.BOOKINGS_TO_EMAIL || "hello@nooksofeden.com"; //we will change this later, currently i am using my email as dumy data
    const fromEmail = process.env.SMTP_FROM_EMAIL || "bookings@nooksofeden.com";
    const siteUrl = process.env.PUBLIC_SITE_URL || "https://nooksofeden.com";

    const humanDate =
      typeof data.date === "string"
        ? new Date(data.date).toDateString()
        : new Date(data.date as any).toDateString();

    const html = await render(
      NookBookingEmail({
        name: data.name,
        email: data.email,
        phone: data.phone,
        nook: data.nook,
        date: humanDate,
        timeFrom: data.timeFrom,
        timeTo: data.timeTo,
        message: data.message,
        siteUrl,
      })
    );

    const text = [
      `New Booking Request`,
      ``,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Nook: ${data.nook}`,
      `Date: ${humanDate}`,
      `Time: ${data.timeFrom} — ${data.timeTo}`,
      data.message ? `` : ``,
      data.message ? `Message:\n${data.message}` : ``,
    ].join("\n");

    const transporter = getTransporter();
    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: data.email,
      subject: `New Booking — ${data.nook} — ${data.name}`,
      html,
      text,
    });

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json(
      { ok: false, error: e?.message || "Unexpected error" },
      { status: 500 }
    );
  }
}
