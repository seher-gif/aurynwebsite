import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/site";
import { HotelTourismPage, HOTEL_TOURISM_PATHS } from "@/components/pages/hotel-tourism";

export const metadata: Metadata = pageMetadata({
    locale: "tr",
    path: HOTEL_TOURISM_PATHS.tr,
    title: "Otel ve Seyahat Acentesi SEO & Dijital Pazarlama",
    description: "Oteller, tur operatörleri ve seyahat acenteleri için SEO, Google Otel Reklamları, Google Ads ve Meta reklamları. Doğrudan rezervasyonlarınızı ölçülebilir şekilde artırın.",
});

export default function OtelTurizmPage() {
    return <HotelTourismPage locale="tr" />;
}
