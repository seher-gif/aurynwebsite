import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/site";
import { ServicePackagesPage } from "@/components/pages/service-packages";
import { PACKAGES_PATHS } from "@/lib/packages";

export const metadata: Metadata = pageMetadata({
    locale: "en",
    path: PACKAGES_PATHS.en,
    title: "Service Packages and Pricing: SEO, Ads, Full Agency",
    description: "Full-service agency, SEO and performance marketing packages with monthly prices. Ad management from TRY 7,000 and SEO from TRY 15,000. Pick a package and we'll call you.",
});

export default function ServicePackagesRoute() {
    return <ServicePackagesPage locale="en" />;
}
