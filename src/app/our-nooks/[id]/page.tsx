// app/our-nooks/[id]/page.tsx
import { notFound } from "next/navigation";
import NookView from "@/components/NookView";
import { NOOKS, NOOK_IDS } from "@/lib/nooks";

type PageProps = { params: { id: string } };

export default function Page({ params }: PageProps) {
  const id = params.id?.toLowerCase();
  const nook = id ? NOOKS[id] : undefined;

  if (!nook) return notFound();
  return <NookView nook={nook} />;
}

// Pre-generate /our-nooks/shangwe, /our-nooks/tumaini, ...
export function generateStaticParams() {
  return NOOK_IDS.map((id) => ({ id }));
}

// Per-page SEO
export function generateMetadata({ params }: PageProps) {
  const id = params.id?.toLowerCase();
  const nook = id ? NOOKS[id] : undefined;

  if (!nook) return {};
  const { title, description } = nook;

  return {
    title: `${title} | Nooks of Eden`,
    description,
    alternates: {
      canonical: `/our-nooks/${id}`,
    },
    openGraph: {
      title: `${title} | Nooks of Eden`,
      description,
      url: `/our-nooks/${id}`,
      type: "article",
    },
  };
}
