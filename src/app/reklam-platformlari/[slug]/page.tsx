import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/pages/landing-page";
import { PLATFORM_CONTENT } from "@/lib/landing/platforms";
import { pageMetadata } from "@/lib/seo/site";
import { PLATFORM_BASE, platformLinks } from "@/lib/sector-nav";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return PLATFORM_CONTENT.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const content = PLATFORM_CONTENT.find((c) => c.slug === slug);
    if (!content) return {};
    return pageMetadata({ locale: "tr", path: `${PLATFORM_BASE}/${slug}`, title: content.metaTitle, description: content.metaDesc });
}

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const content = PLATFORM_CONTENT.find((c) => c.slug === slug);
    if (!content) notFound();
    const path = `${PLATFORM_BASE}/${slug}`;
    return (
        <LandingPage
            content={content}
            path={path}
            parent={{ name: "Reklam Platformları", path: PLATFORM_BASE }}
            siblings={platformLinks().filter((p) => p.href !== path)}
            topic={`platform-${slug}`}
        />
    );
}
