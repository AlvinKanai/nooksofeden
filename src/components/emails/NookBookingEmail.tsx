import * as React from "react";
import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Preview,
  Section,
  Tailwind,
  Text,
  Link as EmailLink,
} from "@react-email/components";

type Props = {
  name: string;
  email: string;
  phone: string;
  nook: string;
  date: string;
  timeFrom: string;
  timeTo: string;
  message?: string;
  siteUrl?: string;
};

export default function NookBookingEmail({
  name,
  email,
  phone,
  nook,
  date,
  timeFrom,
  timeTo,
  message,
  siteUrl = "https://nooksofeden.com",
}: Props) {
  const preview = `New Nooks booking: ${nook} — ${name}`;
  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Tailwind>
        <Body className="bg-[#f7f6f4] text-[#111]">
          <Container className="mx-auto my-6 w-full max-w-[640px] rounded-xl border border-[#e6e4de] bg-white p-0">
            <Section className="rounded-t-xl bg-[#0b3d2c] px-6 py-5 text-white">
              <Text className="m-0 text-base">Nooks of Eden</Text>
              <Text className="m-0 text-2xl font-bold">
                New Booking Request
              </Text>
            </Section>

            <Section className="px-6 py-6">
              <Text className="m-0 mb-2 text-sm text-[#666]">
                Booking Summary
              </Text>
              <Hr className="my-2 border-[#ecebe4]" />
              <table
                style={{ width: "100%", fontSize: 14, lineHeight: "22px" }}
              >
                <tbody>
                  <tr>
                    <td style={{ width: 140, color: "#666" }}>Full Name</td>
                    <td>
                      <strong>{name}</strong>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "#666" }}>Email</td>
                    <td>
                      <EmailLink href={`mailto:${email}`}>{email}</EmailLink>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "#666" }}>Phone</td>
                    <td>
                      <EmailLink href={`tel:${phone}`}>{phone}</EmailLink>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "#666" }}>Nook</td>
                    <td>
                      <strong>{nook}</strong>
                    </td>
                  </tr>
                  <tr>
                    <td style={{ color: "#666" }}>Date</td>
                    <td>{date}</td>
                  </tr>
                  <tr>
                    <td style={{ color: "#666" }}>Time</td>
                    <td>
                      {timeFrom} — {timeTo}
                    </td>
                  </tr>
                </tbody>
              </table>

              {message ? (
                <>
                  <Hr className="my-5 border-[#ecebe4]" />
                  <Text className="m-0 mb-2 text-sm text-[#666]">Message</Text>
                  <Section className="rounded-lg border border-[#ecebe4] bg-[#faf9f7] p-4">
                    <Text className="m-0 whitespace-pre-line">{message}</Text>
                  </Section>
                </>
              ) : null}

              <Hr className="my-6 border-[#ecebe4]" />

              <Text className="m-0 text-sm text-[#444]">
                You can reply directly to this email to continue the
                conversation with the guest.
              </Text>
            </Section>

            <Section className="px-6 py-4">
              <Hr className="my-2 border-[#ecebe4]" />
              <Text className="m-0 text-xs text-[#666]">
                Nooks of Eden — Thoughtfully designed spaces for work, rest and
                gatherings.
              </Text>
            </Section>

            <Section className="rounded-b-xl bg-[#f2f1ec] px-6 py-6 text-center">
              <Text className="m-0 text-sm">
                Follow us:{" "}
                <EmailLink
                  href="https://www.instagram.com/nooksofeden"
                  target="_blank"
                  className="text-[#0b3d2c] underline"
                >
                  Instagram
                </EmailLink>
                {"  •  "}
                <EmailLink
                  href="https://www.facebook.com/nooksofeden/"
                  target="_blank"
                  className="text-[#0b3d2c] underline"
                >
                  Facebook
                </EmailLink>
                {"  •  "}
                <EmailLink
                  href="https://api.whatsapp.com/send/?phone=254740763453&text&type=phone_number&app_absent=0"
                  target="_blank"
                  className="text-[#0b3d2c] underline"
                >
                  WhatsApp
                </EmailLink>
                {"  •  "}
                <EmailLink
                  href="https://www.tiktok.com/@nooks.of.eden"
                  target="_blank"
                  className="text-[#0b3d2c] underline"
                >
                  TikTok
                </EmailLink>
              </Text>
              <Text className="m-0 mt-2 text-xs text-[#666]">
                <EmailLink
                  href={`${siteUrl}/terms`}
                  className="text-[#0b3d2c] underline"
                >
                  Terms & Conditions
                </EmailLink>
                {"  •  "}
                <EmailLink
                  href={`${siteUrl}/privacy`}
                  className="text-[#0b3d2c] underline"
                >
                  Privacy Policy
                </EmailLink>
              </Text>
              <Text className="m-0 mt-2 text-[11px] text-[#8a8a8a]">
                © {new Date().getFullYear()} Nooks of Eden. All rights
                reserved.
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}
