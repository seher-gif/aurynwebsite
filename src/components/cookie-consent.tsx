"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { OPEN_CONSENT_EVENT, getConsent, loadTrackers, saveConsent, subscribeConsent, type Consent } from "@/lib/consent";

const TEXT = {
    tr: {
        title: "Çerez tercihleri",
        body: "Gerekli çerezlere ek olarak, izin verirseniz ziyaretleri ölçmek (Google Analytics) ve reklamlarımızı değerlendirmek (Meta, Google) için çerez kullanırız.",
        policy: "Gizlilik Politikası",
        accept: "Kabul et",
        reject: "Reddet",
        options: "Tercihler",
        save: "Seçimi kaydet",
        necessary: "Gerekli",
        necessaryText: "Güvenlik ve bu tercihin saklanması. Her zaman açık.",
        analytics: "Analitik",
        analyticsText: "Hangi sayfaların ziyaret edildiğini ölçer (Google Analytics).",
        marketing: "Pazarlama",
        marketingText: "Reklamların sonucunu ölçer ve ilgi alanına göre reklam gösterilmesini sağlar (Meta Pixel, Google Tag Manager).",
    },
    en: {
        title: "Cookie preferences",
        body: "Besides necessary cookies, with your permission we use cookies to measure visits (Google Analytics) and evaluate our advertising (Meta, Google).",
        policy: "Privacy Policy",
        accept: "Accept",
        reject: "Reject",
        options: "Options",
        save: "Save choice",
        necessary: "Necessary",
        necessaryText: "Security and remembering this choice. Always on.",
        analytics: "Analytics",
        analyticsText: "Measures which pages are visited (Google Analytics).",
        marketing: "Marketing",
        marketingText: "Measures ad results and allows interest-based ads (Meta Pixel, Google Tag Manager).",
    },
};

const isEnglishPath = (pathname: string) => /^\/en(\/|$)/.test(pathname);

/** Onay penceresi ve onaya bağlı ölçüm araçları. Yönetim ve giriş ekranlarında ikisi de çalışmaz. */
export function CookieConsent() {
    const pathname = usePathname() ?? "";
    const isInternal = /^\/(admin|login)(\/|$)/.test(pathname);
    // Sunucuda "undefined": tercih bilinmeden pencere çizilmez
    const consent = useSyncExternalStore<Consent | null | undefined>(subscribeConsent, getConsent, () => undefined);
    const [reopened, setReopened] = useState(false);

    useEffect(() => {
        if (consent && !isInternal) loadTrackers(consent);
    }, [consent, isInternal]);

    useEffect(() => {
        const open = () => setReopened(true);
        window.addEventListener(OPEN_CONSENT_EVENT, open);
        return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
    }, []);

    if (isInternal || consent === undefined || (consent && !reopened)) return null;
    return <ConsentPanel initial={consent} english={isEnglishPath(pathname)} onDone={() => setReopened(false)} />;
}

function ConsentPanel({ initial, english, onDone }: { initial: Consent | null; english: boolean; onDone: () => void }) {
    const t = TEXT[english ? "en" : "tr"];
    const [showOptions, setShowOptions] = useState(initial !== null);
    const [choice, setChoice] = useState<Consent>(initial ?? { analytics: false, marketing: false });

    const decide = (next: Consent) => {
        saveConsent(next);
        onDone();
    };

    // Üç düğme bilerek aynı görünür: ret, kabul kadar kolay olmalı
    const button = "flex-1 whitespace-nowrap rounded-lg border border-white/30 bg-white/10 px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

    return (
        <section
            aria-label={t.title}
            className="fixed inset-x-3 bottom-24 z-[60] max-h-[75vh] overflow-y-auto rounded-2xl border border-white/20 bg-gray-950 p-5 text-left shadow-2xl sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[27rem]"
        >
            <h2 className="text-base font-bold text-white">{t.title}</h2>
            <p className="mt-2 text-sm leading-6 text-gray-300">
                {t.body}{" "}
                <Link href="/gizlilik-politikasi" className="underline hover:text-white">{t.policy}</Link>
            </p>
            {showOptions && (
                <div className="mt-4 space-y-3">
                    <Option label={t.necessary} text={t.necessaryText} checked disabled />
                    <Option label={t.analytics} text={t.analyticsText} checked={choice.analytics} onChange={(analytics) => setChoice({ ...choice, analytics })} />
                    <Option label={t.marketing} text={t.marketingText} checked={choice.marketing} onChange={(marketing) => setChoice({ ...choice, marketing })} />
                </div>
            )}
            <div className="mt-4 flex gap-2">
                <button type="button" className={button} onClick={() => decide({ analytics: false, marketing: false })}>{t.reject}</button>
                {showOptions
                    ? <button type="button" className={button} onClick={() => decide(choice)}>{t.save}</button>
                    : <button type="button" className={button} onClick={() => setShowOptions(true)}>{t.options}</button>}
                <button type="button" className={button} onClick={() => decide({ analytics: true, marketing: true })}>{t.accept}</button>
            </div>
        </section>
    );
}

function Option({ label, text, checked, disabled, onChange }: { label: string; text: string; checked: boolean; disabled?: boolean; onChange?: (checked: boolean) => void }) {
    return (
        <label className="flex items-start gap-3 text-sm">
            <input
                type="checkbox"
                checked={checked}
                disabled={disabled}
                onChange={(e) => onChange?.(e.target.checked)}
                className="mt-1 h-4 w-4 flex-shrink-0 accent-auryn-magenta"
            />
            <span>
                <span className="font-semibold text-white">{label}</span>
                <span className="block text-gray-400">{text}</span>
            </span>
        </label>
    );
}

/** Tercih penceresini yeniden açar (footer ve gizlilik politikası). */
export function CookiePreferencesButton({ className, children }: { className?: string; children: React.ReactNode }) {
    return (
        <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}>
            {children}
        </button>
    );
}
