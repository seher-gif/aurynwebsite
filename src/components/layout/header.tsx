"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe, Search, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { getAlternatePath, type Locale } from "@/lib/i18n/routes";
import { ECOMMERCE_HUB, ECOMMERCE_PAGES, HEALTH_BASE, HEALTH_HUB, HEALTH_PAGES, PLATFORM_BASE, SERVICE_MENU, platformLinks } from "@/lib/sector-nav";

/** desktopHidden: masaüstünde yer kazanmak için gizlenir (Anasayfa = logo, İletişim = "Teklif Al" butonu). */
type NavItem = { name: string; href: string; desktopHidden?: boolean; children?: { title: string; href: string }[]; platforms?: { title: string; href: string }[] };

const NAV: Record<Locale, NavItem[]> = {
    tr: [
        { name: "Anasayfa", href: "/", desktopHidden: true },
        { name: "Hakkımızda", href: "/hakkimizda" },
        { name: "Hizmetler", href: "/hizmetler", children: SERVICE_MENU, platforms: [{ title: "Tüm Platformlar", href: PLATFORM_BASE }, ...platformLinks()] },
        { name: "Paketler", href: "/hizmet-paketleri" },
        { name: "Otel & Turizm", href: "/hizmetler/otel-turizm-dijital-pazarlama", children: [{ title: "Otel & Turizm Pazarlama", href: "/hizmetler/otel-turizm-dijital-pazarlama" }], platforms: platformLinks("otel") },
        { name: "Sağlık Turizmi", href: HEALTH_HUB, children: HEALTH_PAGES.map((p) => ({ title: p.title, href: `${HEALTH_BASE}/${p.slug}` })), platforms: platformLinks("saglik") },
        { name: "E-ticaret", href: ECOMMERCE_HUB, children: ECOMMERCE_PAGES.map((p) => ({ title: p.title, href: `${ECOMMERCE_HUB}/${p.slug}` })), platforms: platformLinks("eticaret") },
        { name: "Referanslar", href: "/referanslar" },
        { name: "Blog", href: "/blog" },
        { name: "İletişim", href: "/iletisim", desktopHidden: true },
    ],
    en: [
        { name: "Home", href: "/en", desktopHidden: true },
        { name: "About", href: "/en/about" },
        { name: "Services", href: "/en/services" },
        { name: "Pricing", href: "/en/service-packages" },
        { name: "Hotels & Travel", href: "/en/services/hotel-travel-marketing" },
        { name: "Health Tourism", href: "/en/services/health-tourism-marketing" },
        { name: "Case Studies", href: "/en/case-studies" },
        { name: "Blog", href: "/en/blog" },
        { name: "Contact", href: "/en/contact" },
    ],
};

const STRINGS: Record<Locale, { seoAnalysis: string; seoAnalysisHref: string; cta: string; ctaHref: string }> = {
    tr: { seoAnalysis: "SEO Analizi", seoAnalysisHref: "/seo-analizi", cta: "Teklif Al", ctaHref: "/iletisim" },
    en: { seoAnalysis: "SEO Analysis", seoAnalysisHref: "/en/seo-analysis", cta: "Get in Touch", ctaHref: "/en/contact" },
};

export function Header({ locale = "tr" }: { locale?: Locale }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    // Açık olan alt menü (masaüstü: üzerine gelince, mobil: oka basınca)
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        // Initial check
        handleScroll();

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navigation = NAV[locale];
    const t = STRINGS[locale];
    const homeHref = locale === "tr" ? "/" : "/en";
    const otherLocale: Locale = locale === "tr" ? "en" : "tr";
    const switcherHref = (pathname ? getAlternatePath(pathname, locale) : null) || (otherLocale === "en" ? "/en" : "/");

    return (
        <header
            data-test="my-header"
            suppressHydrationWarning
            className={cn(
                "fixed inset-x-0 top-0 z-50 transition-all duration-300",
                scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
            )}
        >
            <nav className="mx-auto flex max-w-7xl items-center justify-between gap-x-6 p-6 xl:px-8" aria-label="Global">
                <div className="flex xl:flex-1">
                    <Link href={homeHref} className="-m-1.5 p-0" suppressHydrationWarning>
                        <Image
                            src="/auryn-wordmark.png"
                            alt="Auryn Dijital - Dijital Pazarlama & SEO Ajansı"
                            width={417}
                            height={112}
                            priority
                            className="h-12 xl:h-10 2xl:h-12 w-auto max-w-none shrink-0"
                        />
                        </Link>
                </div>
                <div className="flex xl:hidden">
                    <button
                        type="button"
                        className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <span className="sr-only">Open main menu</span>
                        <Menu className="h-6 w-6" aria-hidden="true" />
                    </button>
                </div>
                <div className="hidden xl:flex gap-x-4">
                    {navigation.filter((item) => !item.desktopHidden).map((item) => (
                        <div
                            key={item.name}
                            className="relative flex items-center"
                            onMouseEnter={() => setOpenMenu(item.children ? item.name : null)}
                            onMouseLeave={() => setOpenMenu(null)}
                            onKeyDown={(e) => { if (e.key === "Escape") setOpenMenu(null); }}
                            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null); }}
                        >
                            <Link href={item.href} onClick={() => setOpenMenu(null)} className="whitespace-nowrap text-sm font-semibold leading-6 text-white transition-colors hover:text-auryn-magenta">
                                {item.name}
                            </Link>
                            {item.children && (
                                <>
                                    <button
                                        type="button"
                                        className="ml-0.5 text-white/70 hover:text-auryn-magenta"
                                        aria-label={`${item.name} alt menüsü`}
                                        aria-expanded={openMenu === item.name}
                                        onClick={() => setOpenMenu(openMenu === item.name ? null : item.name)}
                                    >
                                        <ChevronDown style={{ width: 14, height: 14 }} aria-hidden="true" />
                                    </button>
                                    {/* Bağlantılar arama motorları için her zaman HTML'de; yalnızca görünürlük değişir */}
                                    <div className={cn("absolute top-full pt-3", openMenu === item.name ? "block" : "hidden")} style={item.name === "Hizmetler" ? { left: 0 } : { right: 0 }}>
                                        <div className="flex overflow-y-auto rounded-2xl border border-white/15 bg-neutral-900 p-2 shadow-2xl" style={{ maxHeight: "calc(100vh - 110px)" }}>
                                            {[{ heading: undefined, links: item.children }, { heading: "Reklam Platformları", links: item.platforms }].map((col) => col.links && (
                                                <div key={col.heading ?? "ana"} className="flex-none" style={{ width: 260 }}>
                                                    {col.heading && <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500">{col.heading}</p>}
                                                    <ul>
                                                        {col.links.map((child) => (
                                                            <li key={child.href}>
                                                                <Link href={child.href} onClick={() => setOpenMenu(null)} className="block rounded-lg px-4 py-2 text-sm text-white hover:bg-white/5 hover:text-auryn-magenta">
                                                                    {child.title}
                                                                </Link>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
                <div className="hidden xl:flex xl:flex-1 xl:justify-end items-center gap-x-4">
                    <Link
                        href={switcherHref}
                        className="flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-auryn-magenta transition-colors"
                        aria-label={locale === "tr" ? "Switch to English" : "Türkçe'ye geç"}
                    >
                        <Globe className="h-4 w-4" />
                        {locale === "tr" ? "EN" : "TR"}
                    </Link>
                    <Button variant="outline" className="bg-auryn-magenta/10 border-auryn-magenta/60 text-white hover:bg-auryn-magenta hover:text-white hover:border-auryn-magenta shadow-[0_0_18px_rgba(229,30,81,0.25)] transition-colors" asChild>
                        <Link href={t.seoAnalysisHref}>
                            <Search style={{ width: 16, height: 16 }} aria-hidden="true" />
                            {t.seoAnalysis}
                        </Link>
                    </Button>
                    <Button className="bg-gradient-to-r from-auryn-magenta to-auryn-purple hover:opacity-90 text-white border-0" asChild>
                        <Link href={t.ctaHref}>{t.cta}</Link>
                    </Button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={cn("xl:hidden", mobileMenuOpen ? "fixed inset-0 z-50" : "hidden")}>
                <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-black px-6 py-6 sm:max-w-sm border-l border-white/10">
                    <div className="flex items-center justify-between">
                        <Link href={homeHref} className="-m-1.5 p-1.5">
                            <Image src="/auryn-wordmark.png" alt="Auryn Dijital" width={417} height={112} className="h-10 w-auto max-w-none" />
                        </Link>
                        <button
                            type="button"
                            className="-m-2.5 rounded-md p-2.5 text-gray-400 hover:text-white"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <span className="sr-only">Close menu</span>
                            <X className="h-6 w-6" aria-hidden="true" />
                        </button>
                    </div>
                    <div className="mt-6 flow-root">
                        <div className="-my-6 divide-y divide-white/10">
                            <div className="space-y-2 py-6">
                                {navigation.map((item) => (
                                    <div key={item.name}>
                                        <div className="-mx-3 flex items-center">
                                            <Link
                                                href={item.href}
                                                className="flex-1 rounded-lg px-3 py-2 text-base font-semibold leading-7 !text-white hover:bg-white/5 hover:!text-auryn-magenta transition-colors"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                {item.name}
                                            </Link>
                                            {item.children && (
                                                <button
                                                    type="button"
                                                    className="p-3 text-white"
                                                    aria-label={`${item.name} alt menüsü`}
                                                    aria-expanded={openMenu === item.name}
                                                    onClick={() => setOpenMenu(openMenu === item.name ? null : item.name)}
                                                >
                                                    <ChevronDown className={cn("h-5 w-5 transition-transform", openMenu === item.name && "rotate-180")} aria-hidden="true" />
                                                </button>
                                            )}
                                        </div>
                                        {item.children && (
                                            <div className={cn("ml-3 border-l border-white/10 pl-3", openMenu === item.name ? "block" : "hidden")}>
                                                {[{ heading: undefined, links: item.children }, { heading: "Reklam Platformları", links: item.platforms }].map((col) => col.links && (
                                                    <div key={col.heading ?? "ana"}>
                                                        {col.heading && <p className="pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-gray-500">{col.heading}</p>}
                                                        {col.links.map((child) => (
                                                            <Link key={child.href} href={child.href} className="block py-2 text-sm !text-gray-300 hover:!text-auryn-magenta" onClick={() => setMobileMenuOpen(false)}>
                                                                {child.title}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                                <Link
                                    href={switcherHref}
                                    className="-mx-3 flex items-center gap-2 rounded-lg px-3 py-2 text-base font-semibold leading-7 !text-white hover:bg-white/5 hover:!text-auryn-magenta transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    <Globe className="h-4 w-4" /> {locale === "tr" ? "English" : "Türkçe"}
                                </Link>
                            </div>
                            <div className="py-6 flex flex-col gap-y-4">
                                <Button variant="outline" className="w-full bg-auryn-magenta/10 border-auryn-magenta/60 text-white hover:bg-auryn-magenta hover:text-white" asChild>
                                    <Link href={t.seoAnalysisHref} onClick={() => setMobileMenuOpen(false)}>
                                        <Search style={{ width: 16, height: 16 }} aria-hidden="true" />
                                        {t.seoAnalysis}
                                    </Link>
                                </Button>
                                <Button className="w-full bg-gradient-to-r from-auryn-magenta to-auryn-purple text-white border-0" asChild>
                                    <Link href={t.ctaHref}>{t.cta}</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
