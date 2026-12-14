import type { Metadata } from "next";
import { LandingPage } from "@/components/pages/landing-page";
import { ECOMMERCE_HUB_CONTENT } from "@/lib/landing/ecommerce";
import { pageMetadata } from "@/lib/seo/site";
import { ECOMMERCE_HUB, ECOMMERCE_PAGES, platformLinks } from "@/lib/sector-nav";

export const metadata: Metadata = pageMetadata({
    locale: "tr",
    path: ECOMMERCE_HUB,
    title: ECOMMERCE_HUB_CONTENT.metaTitle,
    description: ECOMMERCE_HUB_CONTENT.metaDesc,
});

export default function EticaretPage() {
    const content = {
        ...ECOMMERCE_HUB_CONTENT,
        sections: [{ h2: "E-ticaret hizmetlerimiz", cards: ECOMMERCE_PAGES.map((p): [string, string, string] => [p.title, p.summary, `${ECOMMERCE_HUB}/${p.slug}`]) },
            { h2: "Google ve Meta dışındaki reklam platformları", cards: platformLinks("eticaret").map((p): [string, string, string] => [p.title, p.summary, p.href]) }],
    };
    return (
        <LandingPage
            content={content}
            path={ECOMMERCE_HUB}
            parent={{ name: "Hizmetler", path: "/hizmetler" }}
            siblings={ECOMMERCE_PAGES.map((p) => ({ title: p.title, href: `${ECOMMERCE_HUB}/${p.slug}` }))}
            topic="eticaret"
        />
    );
}
