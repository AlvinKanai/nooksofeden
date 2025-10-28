import nodemailer from "nodemailer";

const host = process.env.SMTP_HOST;
const port = Number(process.env.SMTP_PORT || 587);
const user = process.env.SMTP_USER;
const pass = process.env.SMTP_PASS;
const secure = port === 465;
const fromEmail = process.env.SMTP_FROM_EMAIL || "bookings@nooksofeden.com";
const toEmail = process.env.BOOKINGS_TO_EMAIL || "hello@nooksofeden.com";

const transporter = nodemailer.createTransport({
  host, port, secure, auth: { user, pass }, logger: true, debug: true,
});

(async () => {
  try {
    await transporter.verify();
    console.log("SMTP verify OK");

    const info = await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      subject: "SMTP test",
      text: "Hello from Nodemailer test script.",
    });
    console.log("Sent:", info);
  } catch (e) {
    console.error("SMTP test failed:", e);
    process.exit(1);
  }
})();
