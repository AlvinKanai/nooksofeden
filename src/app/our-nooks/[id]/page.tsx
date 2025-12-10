// app/our-nooks/[id]/page.tsx
import { notFound } from "next/navigation";
import Script from "next/script";
import NookView from "@/components/NookView";
import { NOOKS, NOOK_IDS } from "@/lib/nooks";
import { use } from "react";

type PageProps = { params: Promise<{ id: string }> };

const VIDEO_DATA: Record<
  string,
  | {
    name: string;
    description: string;
    url: string;
  }
  | undefined
> = {
  baraka: {
    name: "Baraka Nook Walkthrough",
    description: "Video tour of the Baraka (Blessing) nook at Nooks of Eden.",
    url: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803808/Baraka_-_Made_with_Clipchamp_dwxmxk.mp4",
  },
  "cozy-lounge": {
    name: "Cozy Lounge Walkthrough",
    description: "Welcome experience of the Cozy Lounge at Nooks of Eden.",
    url: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803833/Cozy_Lounge_-_Made_with_Clipchamp_1_qbdtw6.mp4",
  },
  "additional-amenities": {
    name: "Kitchen & Amenities Overview",
    description: "Overview of kitchen and additional amenities available at Nooks of Eden.",
    url: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803826/Kitchen_-_Made_with_Clipchamp_1_crhxwl.mp4",
  },
  mwanga: {
    name: "Mwanga Nook Walkthrough",
    description: "Bright Mwanga (Light) nook walk-through at Nooks of Eden.",
    url: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803784/Mwanga_-_Made_with_Clipchamp_st0o6m.mp4",
  },
  amani: {
    name: "Amani Nook Walkthrough",
    description: "Peaceful Amani nook experience at Nooks of Eden.",
    url: "https://res.cloudinary.com/dz7zc7qvb/video/upload/v1761803779/Amani_-_Made_with_Clipchamp_1_wa9rzn.mp4",
  },
};

export default function Page({ params }: PageProps) {
  const { id } = use(params);
  const nook = id ? NOOKS[id.toLowerCase()] : undefined;
  const video = id ? VIDEO_DATA[id.toLowerCase()] : undefined;

  if (!nook) return notFound();
  return (
    <>
      {video ? (
        <Script
          id={`video-structured-data-${id}`}
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "VideoObject",
              name: video.name,
              description: video.description,
              thumbnailUrl: `${video.url}.jpg`,
              uploadDate: "2024-01-01",
              duration: "PT0M30S",
              contentUrl: video.url,
              embedUrl: video.url,
              isFamilyFriendly: true,
              publisher: {
                "@type": "Organization",
                name: "Nooks of Eden",
                logo: {
                  "@type": "ImageObject",
                  url: "https://nooksofeden.com/logo.png",
                  width: 512,
                  height: 512,
                },
              },
            }),
          }}
        />
      ) : null}
      <NookView nook={nook} />
    </>
  );
}

// Pre-generate /our-nooks/shangwe, /our-nooks/tumaini, ...
export function generateStaticParams() {
  return NOOK_IDS.map((id) => ({ id }));
}

// Per-page SEO
export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const nook = id ? NOOKS[id.toLowerCase()] : undefined;

  if (!nook) return {};
  const { title, description } = nook;

  return {
    title: `${title} - Serene Retreat Space at Nooks of Eden Nairobi`,
    description: `${description} Book this peaceful sanctuary in Kilimani, Nairobi for meditation, therapy, or personal reflection.`,
    keywords: [
      `${title.toLowerCase()} nook`,
      `${title.toLowerCase()} retreat space nairobi`,
      `${title.toLowerCase()} sanctuary kilimani`,
      "wellness retreat nairobi",
      "meditation space kilimani",
      "therapy room nairobi",
      "quiet space kenya",
    ],
    alternates: {
      canonical: `https://nooksofeden.com/our-nooks/${id}`,
    },
    openGraph: {
      title: `${title} - Serene Retreat Space at Nooks of Eden`,
      description: `${description} Book this peaceful sanctuary in Kilimani, Nairobi.`,
      url: `https://nooksofeden.com/our-nooks/${id}`,
      type: "article",
      siteName: "Nooks of Eden",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${title} - Nooks of Eden`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} - Serene Retreat Space at Nooks of Eden`,
      description: `${description} Book your peaceful escape today.`,
      images: ["/og-image.jpg"],
    },
  };
}
