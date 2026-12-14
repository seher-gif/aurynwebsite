import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/pages/landing-page";
import { ECOMMERCE_CONTENT } from "@/lib/landing/ecommerce";
import { pageMetadata } from "@/lib/seo/site";
import { ECOMMERCE_HUB, ECOMMERCE_PAGES } from "@/lib/sector-nav";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return ECOMMERCE_CONTENT.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const content = ECOMMERCE_CONTENT.find((c) => c.slug === slug);
    if (!content) return {};
    return pageMetadata({ locale: "tr", path: `${ECOMMERCE_HUB}/${slug}`, title: content.metaTitle, description: content.metaDesc });
}

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const content = ECOMMERCE_CONTENT.find((c) => c.slug === slug);
    if (!content) notFound();
    return (
        <LandingPage
            content={content}
            path={`${ECOMMERCE_HUB}/${slug}`}
            parent={{ name: "E-ticaret", path: ECOMMERCE_HUB }}
            siblings={ECOMMERCE_PAGES.filter((p) => p.slug !== slug).map((p) => ({ title: p.title, href: `${ECOMMERCE_HUB}/${p.slug}` }))}
            topic={`eticaret-${slug}`}
        />
    );
}
