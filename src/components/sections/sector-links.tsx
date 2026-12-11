import Link from "next/link";
import { ArrowRight, HeartPulse, Hotel } from "lucide-react";
import type { Locale } from "@/lib/i18n/routes";

const STRINGS: Record<Locale, { title: string; items: { name: string; text: string; href: string; icon: typeof Hotel }[] }> = {
    tr: {
        title: "Sektörel uzmanlık",
        items: [
            { name: "Otel, Turizm ve Seyahat Acenteleri", text: "Doğrudan rezervasyon, Google Otel Reklamları ve sezon kampanyaları.", href: "/hizmetler/otel-turizm-dijital-pazarlama", icon: Hotel },
            { name: "Sağlık Turizmi", text: "Klinik ve hastaneler için çok dilli SEO ve mevzuata uyumlu reklam.", href: "/hizmetler/saglik-turizmi-dijital-pazarlama", icon: HeartPulse },
        ],
    },
    en: {
        title: "Industry expertise",
        items: [
            { name: "Hotels, Tourism & Travel Agencies", text: "Direct bookings, Google Hotel Ads and seasonal campaigns.", href: "/en/services/hotel-travel-marketing", icon: Hotel },
            { name: "Health Tourism", text: "Multilingual SEO and policy-compliant ads for clinics and hospitals.", href: "/en/services/health-tourism-marketing", icon: HeartPulse },
        ],
    },
};

export function SectorLinks({ locale = "tr" }: { locale?: Locale }) {
    const t = STRINGS[locale];
    return (
        <div className="relative z-10 mx-auto mt-16 max-w-2xl lg:max-w-none">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-gray-500" lang={locale}>{t.title}</h3>
            <div className="grid gap-6 md:grid-cols-2">
                {t.items.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-gradient-to-br from-gray-900/70 to-black p-6 transition-all hover:border-auryn-magenta/40 hover:-translate-y-1"
                    >
                        <div className="rounded-xl bg-auryn-magenta/10 p-3 transition-colors group-hover:bg-auryn-magenta">
                            <item.icon className="text-auryn-magenta transition-colors group-hover:text-white" style={{ width: 24, height: 24 }} aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <p className="flex items-center gap-2 text-lg font-semibold text-white">
                                {item.name}
                                <ArrowRight className="text-auryn-magenta transition-transform group-hover:translate-x-1" style={{ width: 16, height: 16 }} aria-hidden="true" />
                            </p>
                            <p className="mt-1 text-sm text-gray-400">{item.text}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
