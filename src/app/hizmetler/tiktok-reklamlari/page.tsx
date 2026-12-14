import type { Metadata } from "next";
import { LandingPage } from "@/components/pages/landing-page";
import { TIKTOK_ADS } from "@/lib/landing/ads";
import { pageMetadata } from "@/lib/seo/site";

const PATH = "/hizmetler/tiktok-reklamlari";

export const metadata: Metadata = pageMetadata({ locale: "tr", path: PATH, title: TIKTOK_ADS.metaTitle, description: TIKTOK_ADS.metaDesc });

export default function TiktokReklamlariPage() {
    return <LandingPage content={TIKTOK_ADS} path={PATH} parent={{ name: "Hizmetler", path: "/hizmetler" }} topic="tiktok-reklamlari" />;
}
