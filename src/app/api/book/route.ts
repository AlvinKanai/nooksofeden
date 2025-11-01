import { NextResponse } from "next/server";
import { z } from "zod";
import { render } from "@react-email/render";
import { getTransporter } from "@/lib/mailer";
import NookBookingEmail from "@/components/emails/NookBookingEmail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

function to24hHHmmHrs(t: string): string {
  if (!t) return "";
  const [h = "00", m = "00"] = t.split(":");
  const hh = Number(h);
  const mm = Number(m);
  const HH = pad2(Number.isFinite(hh) ? hh : 0);
  const MM = pad2(Number.isFinite(mm) ? mm : 0);
  return `${HH}${MM}hrs`;
}

function toDateYmd(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

const FormSchema = z.object({
  name: z.string().min(5),
  email: z.string().email(),
  phone: z.string().min(10),
  nook: z.string().min(1),

  date: z.string().or(z.date().transform((d) => d.toISOString())),
  timeFrom: z.string(),
  timeTo: z.string(),
  message: z.string().optional(),

  dateYmd: z.string().optional(),
  timeFrom24: z.string().optional(),
  timeTo24: z.string().optional(),
  sendReceipt: z.boolean().optional(),
  receiptEmail: z.string().email().optional(),
  receiptPreview: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const parsed = FormSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid form data", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const iso =
      typeof data.date === "string" ? data.date : new Date().toISOString();
    const dateObj = data.dateYmd
      ? new Date(`${data.dateYmd}T00:00:00`)
      : new Date(iso);
    const humanDate = toDateYmd(dateObj);

    // Normalize to "HHMMhrs"
    const timeFromHrs = data.timeFrom24
      ? to24hHHmmHrs(data.timeFrom24)
      : to24hHHmmHrs(data.timeFrom);
    const timeToHrs = data.timeTo24
      ? to24hHHmmHrs(data.timeTo24)
      : to24hHHmmHrs(data.timeTo);

    const toEmail = process.env.BOOKINGS_TO_EMAIL || "hello@nooksofeden.com";
    const fromEmail = process.env.SMTP_FROM_EMAIL || "bookings@nooksofeden.com";
    const siteUrl = process.env.PUBLIC_SITE_URL || "https://nooksofeden.com";

    const htmlAdmin = await render(
      NookBookingEmail({
        name: data.name,
        email: data.email,
        phone: data.phone,
        nook: data.nook,
        date: humanDate,
        timeFrom: timeFromHrs,
        timeTo: timeToHrs,
        message: data.message,
        siteUrl,
      })
    );

    const textAdmin = [
      `New Booking Request`,
      ``,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Nook: ${data.nook}`,
      `Date: ${humanDate}`,
      `Time: ${timeFromHrs} — ${timeToHrs}`,
      data.message ? `` : ``,
      data.message ? `Message:\n${data.message}` : ``,
    ].join("\n");

    const transporter = getTransporter();

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: data.email,
      subject: `New Booking — ${data.nook} — ${data.name}`,
      html: htmlAdmin,
      text: textAdmin,
    });

    if (data.sendReceipt && data.receiptEmail) {
      const htmlUser = await render(
        NookBookingEmail({
          name: data.name,
          email: data.email,
          phone: data.phone,
          nook: data.nook,
          date: humanDate,
          timeFrom: timeFromHrs,
          timeTo: timeToHrs,
          message:
            data.message ||
            "We’ve received your booking request and will be in touch within 24 hours.",
          siteUrl,
        })
      );

      const textUser =
        data.receiptPreview ||
        [
          `Hi ${data.name},`,
          ``,
          `We’ve received your booking request. Here’s a copy:`,
          ``,
          `Nook: ${data.nook}`,
          `Date: ${humanDate}`,
          `Time: ${timeFromHrs} — ${timeToHrs}`,
          data.message ? `` : ``,
          data.message ? `Message:\n${data.message}` : ``,
          ``,
          `We’ll get back to you within 24 hours.`,
          `— Nooks of Eden`,
        ].join("\n");

      await transporter.sendMail({
        from: fromEmail,
        to: data.receiptEmail,
        subject: `We received your booking request — ${data.nook}`,
        html: htmlUser,
        text: textUser,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Unexpected error";
    return NextResponse.json({ ok: false, error: msg }, { status: 500 });
  }
}
