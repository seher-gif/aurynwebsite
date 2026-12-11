import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/site";
import { HotelTourismPage, HOTEL_TOURISM_PATHS } from "@/components/pages/hotel-tourism";

export const metadata: Metadata = pageMetadata({
    locale: "en",
    path: HOTEL_TOURISM_PATHS.en,
    title: "Hotel & Travel Agency SEO and Digital Marketing",
    description: "SEO, Google Hotel Ads, Google Ads and Meta campaigns for hotels, resorts, tour operators and travel agencies. Grow direct bookings you can measure.",
});

export default function HotelTravelMarketingPage() {
    return <HotelTourismPage locale="en" />;
}
