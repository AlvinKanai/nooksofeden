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
  metadataBase: new URL("https://nooksofeden.com"),
  title: {
    default: "Nooks of Eden - Serene Sanctuary & Wellness Retreat in Nairobi, Kenya",
    template: "%s | Nooks of Eden"
  },
  description:
    "Discover tranquil wellness retreats in Kilimani, Nairobi. Nooks of Eden offers serene sanctuaries for mindfulness, meditation, therapy sessions, co-working, and personal reflection. Book your peaceful escape today.",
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
    "Retreat centre",
  ],
  authors: [{ name: "Nooks of Eden" }],
  creator: "Nooks of Eden",
  publisher: "Nooks of Eden",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://nooksofeden.com",
    siteName: "Nooks of Eden",
    title: "Nooks of Eden - Serene Sanctuary & Wellness Retreat in Nairobi",
    description:
      "Discover tranquil wellness retreats in Kilimani, Nairobi. Nooks of Eden offers serene sanctuaries for mindfulness, meditation, therapy sessions, co-working, and personal reflection.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Nooks of Eden - Serene Sanctuary in Nairobi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nooks of Eden - Serene Sanctuary & Wellness Retreat in Nairobi",
    description:
      "Discover tranquil wellness retreats in Kilimani, Nairobi. Book your peaceful escape today.",
    images: ["/og-image.jpg"],
    creator: "@nooksofeden",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "ZAwOVU_L-CNxxQemDuIxXM51024mGK1r50G4bNpusAI",
  },
  alternates: {
    canonical: "https://nooksofeden.com",
  },
  category: "Wellness and Retreats",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* DNS Prefetch & Preconnect for faster asset loading */}
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />

        <meta name="yandex-verification" content="7060a0fe2586d4d3" />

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

        {/* Structured Data for Local Business */}
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HealthAndBeautyBusiness",
              "name": "Nooks of Eden",
              "description": "Serene sanctuaries for mindfulness, meditation, therapy sessions, co-working, and personal reflection in Nairobi, Kenya.",
              "url": "https://nooksofeden.com",
              "logo": "https://nooksofeden.com/logo.png",
              "image": "https://nooksofeden.com/og-image.jpg",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Kilimani",
                "addressLocality": "Nairobi",
                "addressRegion": "Nairobi",
                "postalCode": "00200",
                "addressCountry": "KE"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "-1.2864",
                "longitude": "36.7828"
              },
              "priceRange": "2,000 KES per hour",
              "telephone": "+254-740-763453",
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                  "opens": "09:00",
                  "closes": "18:00"
                }
              ],
              "sameAs": [
                "https://www.facebook.com/nooksofeden",
                "https://www.instagram.com/nooksofeden",
                "https://twitter.com/nooksofeden"
              ],
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "5.0",
                "reviewCount": "25"
              }
            })
          }}
        />

        {/* Organization Structured Data */}
        <Script
          id="organization-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Nooks of Eden",
              "url": "https://nooksofeden.com",
              "logo": "https://nooksofeden.com/logo.png",
              "description": "Premier wellness retreat center in Nairobi offering serene sanctuaries for meditation, therapy, and personal growth.",
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "telephone": "+254-740-763453",
                "email": "hello@nooksofeden.com"
              }
            })
          }}
        />

        {/* WebSite structured data with SearchAction for sitelinks search box & Gemini consumption */}
        <Script
          id="website-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "url": "https://nooksofeden.com",
              "name": "Nooks of Eden",
              "inLanguage": "en",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://nooksofeden.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />

        {/* FAQPage schema to enrich snippets and assist AI/LLM consumption */}
        <Script
          id="faq-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What is Nooks of Eden?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nooks of Eden is a serene wellness retreat in Kilimani, Nairobi offering tranquil spaces for meditation, therapy sessions, quiet co-working, and personal reflection."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Where is Nooks of Eden located?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We are located in Kilimani, Nairobi, Kenya."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What services can I book?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You can book serene nooks for meditation, therapy sessions, private meetings, quiet co-working, and personal retreats."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How do I book a nook?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Use the online booking form at https://nooksofeden.com/book to select your date, time, and preferred nook."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What are your hours?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "We are open daily from 9:00 AM to 6:00 PM EAT."
                  }
                }
              ]
            })
          }}
        />

        {/* Breadcrumb List */}
        <Script
          id="breadcrumb-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://nooksofeden.com"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Our Nooks",
                  "item": "https://nooksofeden.com/our-nooks"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "Book",
                  "item": "https://nooksofeden.com/book"
                }
              ]
            })
          }}
        />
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
