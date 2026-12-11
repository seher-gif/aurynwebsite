import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/site";
import { ServicePackagesPage } from "@/components/pages/service-packages";
import { PACKAGES_PATHS } from "@/lib/packages";

export const metadata: Metadata = pageMetadata({
    locale: "tr",
    path: PACKAGES_PATHS.tr,
    title: "Hizmet Paketleri ve Fiyatlar: SEO, Reklam, Ajans",
    description: "Ajans full, SEO ve performans pazarlama paketleri ile aylık fiyatlar. 7.000 ₺'den başlayan reklam yönetimi, 15.000 ₺'den başlayan SEO paketleri. Paketi seçin, sizi arayalım.",
});

export default function HizmetPaketleriPage() {
    return <ServicePackagesPage locale="tr" />;
}
