import type { Metadata } from "next";
import { LandingPage } from "@/components/pages/landing-page";
import { CHATGPT_ADS } from "@/lib/landing/ads";
import { pageMetadata } from "@/lib/seo/site";

const PATH = "/hizmetler/chatgpt-reklamlari";

export const metadata: Metadata = pageMetadata({ locale: "tr", path: PATH, title: CHATGPT_ADS.metaTitle, description: CHATGPT_ADS.metaDesc });

export default function ChatgptReklamlariPage() {
    return <LandingPage content={CHATGPT_ADS} path={PATH} parent={{ name: "Hizmetler", path: "/hizmetler" }} topic="chatgpt-reklamlari" />;
}
