import type { Metadata } from "next";
import { LandingPage } from "@/components/pages/landing-page";
import { ChannelPlanner } from "@/components/sections/channel-planner";
import { PLATFORM_HUB_CONTENT } from "@/lib/landing/platforms";
import { pageMetadata } from "@/lib/seo/site";
import { PLATFORM_BASE, platformLinks } from "@/lib/sector-nav";

export const metadata: Metadata = pageMetadata({
    locale: "tr",
    path: PLATFORM_BASE,
    title: PLATFORM_HUB_CONTENT.metaTitle,
    description: PLATFORM_HUB_CONTENT.metaDesc,
});

export default function ReklamPlatformlariPage() {
    const content = {
        ...PLATFORM_HUB_CONTENT,
        sections: [{ h2: "Platformlar", cards: platformLinks().map((p): [string, string, string] => [p.title, p.summary, p.href]) }],
    };
    return (
        <LandingPage content={content} path={PLATFORM_BASE} parent={{ name: "Hizmetler", path: "/hizmetler" }} topic="reklam-platformlari">
            <ChannelPlanner />
        </LandingPage>
    );
}
