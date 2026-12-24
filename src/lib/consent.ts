/**
 * Çerez onayı. Ziyaretçi izin vermeden hiçbir ölçüm/reklam aracı yüklenmez.
 * analytics -> Google Analytics; marketing -> Tag Manager (Meta Lead/Contact) ve Meta Pixel.
 * Yeni bir araç eklerken loadTrackers içine, doğru izin altına koyun; layout'a doğrudan script eklemeyin.
 */
export type Consent = { analytics: boolean; marketing: boolean };

const KEY = "auryn-cerez-tercihi";
/** Araçlar ya da amaçlar değişirse artırın: herkese yeniden sorulur. */
const VERSION = 1;
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

const GA_ID = "G-HF3FZLXHGG";
const GTM_ID = "GTM-NWPZWHJQ";
const META_PIXEL_ID = "2899373010451103";

export const OPEN_CONSENT_EVENT = "auryn:cerez-tercihleri";

/** Bu sayfa görünümündeki seçim; tarayıcı depolamaya izin vermese de geçerlidir. */
let current: Consent | null = null;
const listeners = new Set<() => void>();

export function getConsent(): Consent | null {
    if (current) return current;
    try {
        const saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
        if (saved?.v !== VERSION || !(Date.now() - saved.at < MAX_AGE_MS)) return null;
        current = { analytics: saved.analytics === true, marketing: saved.marketing === true };
    } catch {
        // Depolama kapalı ya da kayıt bozuk: izin yok sayılır
    }
    return current;
}

export function subscribeConsent(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
}

export function saveConsent(next: Consent) {
    const previous = getConsent();
    current = next;
    try {
        localStorage.setItem(KEY, JSON.stringify({ v: VERSION, at: Date.now(), ...next }));
    } catch {
        // Kaydedilemezse seçim yalnızca bu sayfa görünümünde geçerli olur
    }
    const withdrawn = (previous?.analytics && !next.analytics) || (previous?.marketing && !next.marketing);
    if (withdrawn) {
        // Yüklenmiş bir araç durdurulamaz: çerezleri silip sayfayı araçsız yeniden aç
        clearCookies(next);
        window.location.reload();
        return;
    }
    listeners.forEach((listener) => listener());
}

function clearCookies(consent: Consent) {
    const host = window.location.hostname.replace(/^www\./, "");
    for (const cookie of document.cookie.split(";")) {
        const name = cookie.split("=")[0].trim();
        const isAnalytics = /^(_ga|_gid|_gat)/.test(name);
        const isMarketing = /^(_fbp|_fbc|_gcl)/.test(name);
        if ((isAnalytics && !consent.analytics) || (isMarketing && !consent.marketing)) {
            for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
                document.cookie = `${name}=; path=/; max-age=0${domain}`;
            }
        }
    }
}

type Fbq = { (...args: unknown[]): void; callMethod?: (...args: unknown[]) => void; queue: unknown[]; push: unknown; loaded: boolean; version: string };
type TrackerWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; fbq?: Fbq; _fbq?: Fbq };

const loaded = { base: false, analytics: false, marketing: false };

function addScript(src: string) {
    const script = document.createElement("script");
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
}

export function loadTrackers(consent: Consent) {
    if (!consent.analytics && !consent.marketing) return;
    const w = window as TrackerWindow;
    const dataLayer = (w.dataLayer = w.dataLayer ?? []);
    // gtag, dizi değil "arguments" nesnesi bekler
    const gtag = (w.gtag = w.gtag ?? function () {
        // eslint-disable-next-line prefer-rest-params
        dataLayer.push(arguments);
    });

    const ads = consent.marketing ? "granted" : "denied";
    gtag("consent", loaded.base ? "update" : "default", {
        analytics_storage: consent.analytics ? "granted" : "denied",
        ad_storage: ads,
        ad_user_data: ads,
        ad_personalization: ads,
    });
    loaded.base = true;

    if (consent.analytics && !loaded.analytics) {
        loaded.analytics = true;
        gtag("js", new Date());
        gtag("config", GA_ID);
        addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
    }

    if (consent.marketing && !loaded.marketing) {
        loaded.marketing = true;
        dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
        addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
        loadMetaPixel(w);
    }
}

function loadMetaPixel(w: TrackerWindow) {
    if (!w.fbq) {
        const fbq = function (...args: unknown[]) {
            if (fbq.callMethod) fbq.callMethod(...args);
            else fbq.queue.push(args);
        } as Fbq;
        fbq.push = fbq;
        fbq.loaded = true;
        fbq.version = "2.0";
        fbq.queue = [];
        w.fbq = w._fbq = fbq;
        addScript("https://connect.facebook.net/en_US/fbevents.js");
    }
    w.fbq("init", META_PIXEL_ID);
    w.fbq("track", "PageView");
}
