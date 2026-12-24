import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReferencesSection } from "@/components/sections/references";
import { whatsappUrl } from "@/lib/whatsapp";
import type { Locale } from "@/lib/i18n/routes";

/** Ana sayfadaki kanıt ve iletişim bölümleri (TR/EN). */

// Rakamlar components/case-study/lys-polychem-report.tsx ile aynı olmalı.
const CASE: Record<Locale, {
    eyebrow: string; title: string; highlight: string; text: string; note: string; cta: string; href: string;
    stats: [value: string, label: string, sub: string][];
}> = {
    tr: {
        eyebrow: "Vaka çalışması",
        title: "Lys Polychem:",
        highlight: "tıklama maliyeti 58,88 TL'den 5,75 TL'ye",
        text: "PVC ve kablo kompaundu üreten, ihracat odaklı bir sanayi firması. Google Ads yönetimini, SEO takibini ve dönüşüm ölçümünü birlikte yürüttük.",
        note: "Dönem: Temmuz 2025 – Temmuz 2026. Başlangıç ölçümü Haziran–Temmuz 2025'te yaklaşık 4 haftalıktır. Sonuçlar sektöre, bütçeye ve rekabete göre değişir.",
        cta: "Vakanın tamamını inceleyin",
        href: "/referanslar/lys-polychem-dijital-performans-vaka-calismasi",
        stats: [
            ["258", "Tamamlanan form", "144 farklı kullanıcıdan"],
            ["27.003", "Reklam tıklaması", "Google Ads"],
            ["5,75 TL", "Ortalama tıklama maliyeti", "Başlangıçta 58,88 TL"],
            ["123.949", "Organik gösterim", "Google Search Console"],
        ],
    },
    en: {
        eyebrow: "Case study",
        title: "Lys Polychem:",
        highlight: "cost per click from 58.88 TL to 5.75 TL",
        text: "An export-focused manufacturer of PVC and cable compounds. We ran Google Ads management, SEO tracking and conversion measurement together.",
        note: "Period: July 2025 – July 2026. The baseline covers about 4 weeks in June–July 2025. Results vary by industry, budget and competition.",
        cta: "Read the full case study",
        href: "/en/case-studies/lys-polychem-digital-performance-case-study",
        stats: [
            ["258", "Completed forms", "from 144 distinct users"],
            ["27,003", "Ad clicks", "Google Ads"],
            ["5.75 TL", "Average cost per click", "58.88 TL at the start"],
            ["123,949", "Organic impressions", "Google Search Console"],
        ],
    },
};

const CONTACT: Record<Locale, { title: string; text: string; whatsapp: string; form: string; formHref: string }> = {
    tr: {
        title: "Sizin için ne yapabileceğimizi konuşalım",
        text: "Web sitenizi ve hedefinizi yazın, nereden başlamanız gerektiğini birlikte belirleyelim.",
        whatsapp: "WhatsApp'tan yazın",
        form: "Teklif formunu doldurun",
        formHref: "/iletisim#form",
    },
    en: {
        title: "Let's talk about what we can do for you",
        text: "Send us your website and your goal, and we will work out together where to start.",
        whatsapp: "Message us on WhatsApp",
        form: "Fill in the enquiry form",
        formHref: "/en/contact#form",
    },
};

export function WhatsAppButton({ locale, className = "" }: { locale: Locale; className?: string }) {
    return (
        <Button size="lg" variant="outline" className={`bg-transparent border-white/20 text-white hover:bg-white/10 h-12 px-8 text-base rounded-xl ${className}`} asChild>
            <a href={whatsappUrl(locale)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" />
                {CONTACT[locale].whatsapp}
            </a>
        </Button>
    );
}

/** Lys Polychem vaka özeti; ana sayfada ve Google Ads hizmet sayfasında kullanılır. */
export function CaseHighlight({ locale }: { locale: Locale }) {
    const c = CASE[locale];
    return (
        <section aria-labelledby="case-heading" className="mx-auto max-w-7xl px-6 lg:px-8 pb-12">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-auryn-magenta/10 via-gray-900/40 to-auryn-purple/10 p-6 sm:p-10">
                <p className="text-base font-semibold text-auryn-magenta">{c.eyebrow}</p>
                <h2 id="case-heading" className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                    {c.title}{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-auryn-magenta to-auryn-purple">{c.highlight}</span>
                </h2>
                <p className="mt-4 max-w-3xl text-gray-300">{c.text}</p>
                <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
                    {c.stats.map(([value, label, sub]) => (
                        <div key={label} className="flex flex-col rounded-2xl border border-white/10 bg-black/40 p-5">
                            <dt className="order-2 mt-2 text-sm font-semibold text-white">{label}</dt>
                            <dd className="order-1 text-2xl font-bold text-auryn-magenta sm:text-3xl">{value}</dd>
                            <dd className="order-3 mt-1 text-xs text-gray-400">{sub}</dd>
                        </div>
                    ))}
                </dl>
                <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <Link href={c.href} className="inline-flex flex-shrink-0 items-center font-semibold text-white hover:text-auryn-magenta transition-colors">
                        {c.cta}
                        <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                    </Link>
                    <p className="max-w-xl text-xs text-gray-400">{c.note}</p>
                </div>
            </div>
        </section>
    );
}

export function HomeProof({ locale }: { locale: Locale }) {
    return (
        <>
            <ReferencesSection locale={locale} />
            <CaseHighlight locale={locale} />
        </>
    );
}

export function HomeContactCta({ locale }: { locale: Locale }) {
    const c = CONTACT[locale];
    return (
        <section className="px-6 py-24 text-center lg:px-8">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{c.title}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">{c.text}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" className="bg-gradient-to-r from-auryn-magenta to-auryn-purple hover:opacity-90 text-white border-0 h-12 px-8 text-base rounded-xl" asChild>
                    <Link href={c.formHref}>{c.form}</Link>
                </Button>
                <WhatsAppButton locale={locale} />
            </div>
        </section>
    );
}
