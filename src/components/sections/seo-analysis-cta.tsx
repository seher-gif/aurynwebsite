import Link from "next/link";
import { ArrowRight, Gauge, Search } from "lucide-react";
import type { Locale } from "@/lib/i18n/routes";

const STRINGS: Record<Locale, {
    badge: string;
    title: string;
    text: string;
    label: string;
    placeholder: string;
    button: string;
    note: string;
    action: string;
    more: string;
}> = {
    tr: {
        badge: "Ücretsiz • Üyelik gerektirmez",
        title: "Sitenizin SEO puanını hemen öğrenin",
        text: "Teknik SEO, hız (PageSpeed) ve içerik kontrolleri; adresinizi yazın, analiz hemen başlasın.",
        label: "Web sitenizin adresi",
        placeholder: "ornekfirma.com",
        button: "Ücretsiz SEO Analizi",
        note: "Sonuçlar ekranda görünür; isterseniz detaylı raporu e-postanıza gönderiyoruz.",
        action: "/seo-analizi",
        more: "Analiz neleri kontrol ediyor?",
    },
    en: {
        badge: "Free • No sign-up needed",
        title: "Get your website's SEO score now",
        text: "Technical SEO, PageSpeed and content checks. Enter your address and the analysis starts right away.",
        label: "Your website address",
        placeholder: "yourcompany.com",
        button: "Free SEO Analysis",
        note: "Results appear on screen; we can also email you a detailed report.",
        action: "/en/seo-analysis",
        more: "What does the analysis check?",
    },
};

/**
 * Anasayfa hero'sundaki belirgin SEO analizi kutusu. JS gerektirmez:
 * form GET ile /seo-analizi?site=... adresine gider, analiz orada otomatik başlar.
 */
export function SeoAnalysisCta({ locale = "tr" }: { locale?: Locale }) {
    const t = STRINGS[locale];

    return (
        <section aria-labelledby="seo-analysis-cta-title" className="relative mx-auto mt-14 max-w-3xl">
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-auryn-magenta via-auryn-purple to-auryn-magenta opacity-80 blur-[2px]" aria-hidden="true" />
            <div className="relative rounded-3xl bg-gray-950/95 p-6 text-left ring-1 ring-white/10 sm:p-8">
                <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-auryn-magenta/15 px-3 py-1 text-xs font-semibold text-auryn-magenta ring-1 ring-auryn-magenta/30">
                        <Gauge style={{ width: 14, height: 14 }} aria-hidden="true" />
                        {t.badge}
                    </span>
                </div>
                <h2 id="seo-analysis-cta-title" className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {t.title}
                </h2>
                <p className="mt-2 text-base text-gray-400">{t.text}</p>

                <form action={t.action} method="get" className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <label htmlFor="seo-cta-site" className="sr-only">{t.label}</label>
                    <div className="relative min-w-0 flex-1">
                        <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" style={{ width: 20, height: 20 }} aria-hidden="true" />
                        <input
                            id="seo-cta-site"
                            name="site"
                            type="text"
                            inputMode="url"
                            autoComplete="url"
                            required
                            maxLength={200}
                            placeholder={t.placeholder}
                            className="h-14 w-full rounded-xl border-2 border-white/10 bg-black/60 pl-12 pr-4 text-base text-white placeholder:text-gray-500 transition-colors focus:border-auryn-magenta focus:outline-none"
                        />
                    </div>
                    <button
                        type="submit"
                        className="inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-auryn-magenta to-auryn-purple px-7 text-base font-semibold text-white shadow-lg shadow-auryn-magenta/30 transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        {t.button}
                        <ArrowRight style={{ width: 18, height: 18 }} aria-hidden="true" />
                    </button>
                </form>

                <div className="mt-4 flex flex-col gap-1 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>{t.note}</p>
                    <Link href={t.action} className="font-semibold text-gray-300 hover:text-auryn-magenta transition-colors">
                        {t.more} →
                    </Link>
                </div>
            </div>
        </section>
    );
}
