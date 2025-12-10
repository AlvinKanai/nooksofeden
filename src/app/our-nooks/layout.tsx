import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Explore Our Nooks - Serene Retreat Spaces in Nairobi",
    description:
        "Discover our thoughtfully designed retreat spaces at Nooks of Eden in Kilimani, Nairobi. Browse Mwanga, Tumaini, Shangwe, Furaha, Upendo, and Amani - each nook offers a unique sanctuary for mindfulness, therapy, creative work, and personal reflection.",
    keywords: [
        "retreat spaces nairobi",
        "wellness rooms kilimani",
        "meditation spaces nairobi",
        "therapy rooms kilimani",
        "quiet spaces nairobi",
        "sanctuary rooms kenya",
        "nooks of eden rooms",
        "retreat center spaces nairobi",
    ],
    openGraph: {
        title: "Explore Our Nooks - Serene Retreat Spaces at Nooks of Eden",
        description:
            "Discover thoughtfully designed retreat spaces in Kilimani, Nairobi. Each nook offers a unique sanctuary for your wellness journey.",
        url: "https://nooksofeden.com/our-nooks",
        type: "website",
    },
    alternates: {
        canonical: "https://nooksofeden.com/our-nooks",
    },
};

export default function OurNooksLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
