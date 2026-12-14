import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/pages/landing-page";
import { HEALTH_CONTENT } from "@/lib/landing/health";
import { pageMetadata } from "@/lib/seo/site";
import { HEALTH_BASE, HEALTH_HUB, HEALTH_PAGES } from "@/lib/sector-nav";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return HEALTH_CONTENT.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const content = HEALTH_CONTENT.find((c) => c.slug === slug);
    if (!content) return {};
    return pageMetadata({ locale: "tr", path: `${HEALTH_BASE}/${slug}`, title: content.metaTitle, description: content.metaDesc });
}

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const content = HEALTH_CONTENT.find((c) => c.slug === slug);
    if (!content) notFound();
    return (
        <LandingPage
            content={content}
            path={`${HEALTH_BASE}/${slug}`}
            parent={{ name: "Sağlık Turizmi", path: HEALTH_HUB }}
            siblings={HEALTH_PAGES.filter((p) => p.slug !== slug).map((p) => ({ title: p.title, href: `${HEALTH_BASE}/${p.slug}` }))}
            topic={`saglik-${slug}`}
        />
    );
}
