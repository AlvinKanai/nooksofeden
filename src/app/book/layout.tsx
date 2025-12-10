import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Book Your Serene Sanctuary - Reserve a Nook in Nairobi",
    description:
        "Book your peaceful retreat at Nooks of Eden in Kilimani, Nairobi. Reserve a serene sanctuary for meditation, therapy sessions, co-working, or personal reflection. Easy online booking available.",
    keywords: [
        "book retreat nairobi",
        "reserve wellness space kilimani",
        "book meditation room nairobi",
        "reserve therapy room kenya",
        "book co-working space kilimani",
        "wellness center booking nairobi",
        "reserve quiet space nairobi",
        "book sanctuary room kilimani",
    ],
    openGraph: {
        title: "Book Your Serene Sanctuary at Nooks of Eden - Nairobi",
        description:
            "Reserve your peaceful retreat space in Kilimani, Nairobi. Easy online booking for meditation, therapy, co-working, and personal reflection.",
        url: "https://nooksofeden.com/book",
        type: "website",
    },
    alternates: {
        canonical: "https://nooksofeden.com/book",
    },
};

export default function BookLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
