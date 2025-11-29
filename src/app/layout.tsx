import type { Metadata } from "next";
import Script from "next/script";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import FloatingFooterNav from "@/components/FloatingFooterNav";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nooks of Eden",
  description:
    "Nooks of Eden are serene sanctuaries for the soul designed to help you step away from life’s demands and embrace solitude and stillness.",
  keywords: [
    "serene sanctuaries nairobi",
    "retreat centers in nairobi",
    "wellness center kilimani",
    "personal retreat spaces kenya",
    "mindfulness and meditation nairobi",
    "quiet co-working spaces kilimani",
    "therapy session rooms nairobi",
    "private reflection nooks",
    "small group meeting venues nairobi",
    "book club spaces kilimani",
    "rest spaces for caregivers nairobi",
    "nursing mothers rooms kenya",
    "urban sanctuary nairobi",
    "holistic wellness spaces",
    "creative collaboration spots",
    "guided self-discovery venues",
    "nooks of eden",
    "nooksofeden",
    "eden wellness",
    "calm spaces",
    "serene spaces",
    "solitude spaces",
    "inner peace retreats",
    "calm spaces nairobi",
    "serene spaces kilimani",
    "serene spaces nairobi",
    "solitude spaces nairobi",
    "inner peace retreats kenya",
    "retreat centers in kilimani",
    "co-working spaces in kilimani",
    "co-working spaces in nairobi",
    "nooks of eden kilimani",
    "nooks of eden nairobi",
    "places to reflect in nairobi",
    "wellness center nairobi",
    "mindfulness kenya",
    "meditation space nairobi",
    "quiet places nairobi",
    "personal retreat kenya",
    "quiet co-working nairobi",
    "creative space kilimani",
    "kilimani wellness",
    "nairobi retreat",
    "serenity",
    "stillness",
    "reflection",
    "creativity",
    "quiet rest",
    "Therapy centers",
    "Therapy rooms",
    "Counseling rooms",
    "Counseling centre",
    "Counseling center",
    "Small meeting venues",
    "Meeting venues",
    "Small meetings spaces",
    "Small meeting space",
    "Meeting rooms for hire",
    "Small meeting rooms for hire",
    "Book club spaces",
    "Book club venue",
    "Book club rooms",
    "Rest for care givers",
    "Rest for nursing mothers",
    "Solo spots Nairobi",
    "Solo Rest space",
    "Day rent space",
    "Day working space",
    "Hourly working space",
    "Rest and recharge space",
    "Unplug spaces",
    "Disconnect spaces",
    "Retreat space",
    "Retreat center",
    "Retreat centre",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer', '${process.env.NEXT_PUBLIC_GTM_ID}');
          `}
        </Script>
        {/* End Google Tag Manager */}

        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
            `,
          }}
        />
        {/* End Google Analytics */}
      </head>
      <body className={`${montserrat.variable} antialiased `}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Header />
        {children}
        <Toaster position="top-right" richColors />
        <div
          id="footer-sentry"
          className="h-px w-full relative -mb-px"
          style={{ top: "-200px" }}
          aria-hidden="true"
        />
        <SpeedInsights />
        <Analytics />
        <Footer />
        <FloatingFooterNav />
      </body>
    </html>
  );
}
