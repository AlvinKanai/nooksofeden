// app/our-nooks/[id]/page.tsx
import { notFound } from "next/navigation";
import NookView from "@/components/NookView";
import { NOOKS, NOOK_IDS } from "@/lib/nooks";
import { use } from "react";

type PageProps = { params: Promise<{ id: string }> };

export default function Page({ params }: PageProps) {
  const { id } = use(params);
  const nook = id ? NOOKS[id.toLowerCase()] : undefined;

  if (!nook) return notFound();
  return <NookView nook={nook} />;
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
