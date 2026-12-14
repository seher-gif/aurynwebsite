/** Açılır menülerdeki alt sayfaların tek listesi: header, footer, sitemap ve iletişim formu buradan okur. */

export type NavLink = { slug: string; title: string; summary: string };

export const HEALTH_HUB = "/hizmetler/saglik-turizmi-dijital-pazarlama";
export const HEALTH_BASE = "/saglik-turizmi";
export const ECOMMERCE_HUB = "/e-ticaret";

export const HEALTH_PAGES: NavLink[] = [
    { slug: "performans-paketleri", title: "Performans Paketleri", summary: "Uluslararası hasta talebi için reklam yönetimi paketleri" },
    { slug: "mentorluk-paketleri", title: "Mentörlük Paketleri", summary: "Klinik pazarlama ekibinize danışmanlık ve eğitim" },
    { slug: "dijital-reklam-yonetimi", title: "Dijital Reklam Yönetimi", summary: "Google, Meta ve TikTok'ta mevzuata uyumlu kampanyalar" },
    { slug: "seo", title: "SEO", summary: "Çok dilli sağlık turizmi SEO'su" },
    { slug: "geo", title: "GEO", summary: "ChatGPT ve yapay zeka aramalarında klinik görünürlüğü" },
    { slug: "sosyal-medya-yonetimi", title: "Sosyal Medya Yönetimi", summary: "Güven veren, kurallara uygun sosyal medya" },
    { slug: "kurumsal-web-sitesi-tasarimi", title: "Kurumsal Web Sitesi Tasarımı", summary: "Çok dilli, hızlı ve talep toplayan klinik sitesi" },
];

export const ECOMMERCE_PAGES: NavLink[] = [
    { slug: "performans-paketleri", title: "Performans Paketleri", summary: "Satış odaklı reklam yönetimi paketleri" },
    { slug: "mentorluk-paketleri", title: "Mentörlük Paketleri", summary: "E-ticaret ekibiniz için danışmanlık ve eğitim" },
    { slug: "ciro-odakli-paketler", title: "Ciro Odaklı Paketler", summary: "Sabit ücret ve ciroya bağlı başarı payı modeli" },
    { slug: "seo", title: "SEO", summary: "Kategori ve ürün sayfaları için e-ticaret SEO'su" },
    { slug: "geo", title: "GEO", summary: "Ürünlerinizin yapay zeka aramalarında görünmesi" },
    { slug: "sosyal-medya-yonetimi", title: "Sosyal Medya Yönetimi", summary: "Satışa bağlanan sosyal medya içeriği" },
    { slug: "kurulum-paketleri", title: "Kurulum Paketleri", summary: "Mağaza, ölçüm ve reklam altyapısı kurulumu" },
    { slug: "site-yonetimi", title: "Site Yönetimi", summary: "Ürün, kampanya ve teknik takibin günlük yönetimi" },
    { slug: "e-ticaret-sitesi-paketleri", title: "E-ticaret Sitesi Paketleri", summary: "Satışa hazır e-ticaret sitesi kurulumu" },
    { slug: "trendyol-magaza-yonetimi", title: "Trendyol Mağaza Yönetimi", summary: "Listeleme, fiyat, kampanya ve Trendyol reklamları" },
    { slug: "hepsiburada-magaza-yonetimi", title: "Hepsiburada Mağaza Yönetimi", summary: "Katalog, buybox, kampanya ve HepsiAd yönetimi" },
];

export const SERVICE_MENU: { href: string; title: string }[] = [
    { href: "/hizmetler", title: "Tüm Hizmetler" },
    { href: "/hizmetler/seo-optimizasyonu", title: "SEO" },
    { href: "/hizmetler/google-ads-yonetimi", title: "Google Ads Yönetimi" },
    { href: "/hizmetler/meta-ads", title: "Meta Ads" },
    { href: "/hizmetler/tiktok-reklamlari", title: "TikTok Reklamları" },
    { href: "/hizmetler/chatgpt-reklamlari", title: "ChatGPT Reklamları" },
    { href: "/hizmetler/sosyal-medya-yonetimi", title: "Sosyal Medya Yönetimi" },
    { href: "/hizmetler/icerik-pazarlamasi", title: "İçerik Pazarlaması" },
    { href: "/hizmetler/raporlama-analiz", title: "Raporlama & Analiz" },
];

/** İletişim formunda ?konu=<anahtar> ile gelen başlık. Anahtar: saglik-<slug>, eticaret-<slug> ya da reklam adı. */
export function topicTitle(key: string | null): string | undefined {
    if (!key) return undefined;
    if (key === "eticaret") return "E-ticaret";
    if (key === "reklam-platformlari") return "Reklam Platformları";
    const platform = PLATFORM_PAGES.find((p) => key === `platform-${p.slug}`);
    if (platform) return platform.title;
    if (key === "chatgpt-reklamlari") return "ChatGPT Reklamları";
    if (key === "tiktok-reklamlari") return "TikTok Reklamları";
    const health = HEALTH_PAGES.find((p) => key === `saglik-${p.slug}`);
    if (health) return `Sağlık Turizmi · ${health.title}`;
    const shop = ECOMMERCE_PAGES.find((p) => key === `eticaret-${p.slug}`);
    if (shop) return `E-ticaret · ${shop.title}`;
    return undefined;
}

export const PLATFORM_BASE = "/reklam-platformlari";

export type Sector = "eticaret" | "otel" | "saglik";

export const PLATFORM_PAGES: (NavLink & { sectors: Sector[] })[] = [
    { slug: "google-hotel-ads", title: "Google Hotel Ads", summary: "Google arama ve Haritalar'da oda fiyatlarınız", sectors: ["otel"] },
    { slug: "koddi", title: "Koddi", summary: "Metasearch ve commerce media kampanya yönetimi", sectors: ["otel", "eticaret"] },
    { slug: "yandex-reklamlari", title: "Yandex Reklamları", summary: "Rusça konuşan pazarlar ve Yandex araması", sectors: ["otel", "saglik", "eticaret"] },
    { slug: "programatik-reklam", title: "Programatik Reklam", summary: "Display, video ve CTV envanterinde otomatik satın alma", sectors: ["otel", "saglik", "eticaret"] },
    { slug: "dv360", title: "DV360", summary: "Display & Video 360 ile programatik yönetim", sectors: ["otel", "saglik", "eticaret"] },
    { slug: "taboola-reklamlari", title: "Taboola Reklamları", summary: "Haber ve yayıncı sitelerinde native reklam", sectors: ["otel", "saglik", "eticaret"] },
    { slug: "richads-reklamlari", title: "RichAds Reklamları", summary: "Push, popunder, native ve Telegram reklamları", sectors: ["eticaret"] },
];

export function platformLinks(sector?: Sector): { title: string; href: string; summary: string }[] {
    return PLATFORM_PAGES.filter((p) => !sector || p.sectors.includes(sector)).map((p) => ({ title: p.title, href: `${PLATFORM_BASE}/${p.slug}`, summary: p.summary }));
}
