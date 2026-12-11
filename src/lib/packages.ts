import type { Locale } from "@/lib/i18n/routes";

/**
 * Hizmet paketleri: /hizmet-paketleri sayfası ve iletişim formundaki
 * otomatik doldurma (?paket=<id>) aynı veriyi kullanır.
 * Fiyatlar aylık, TL, KDV hariç; reklam bütçesi dahil değildir.
 */

export const PACKAGES_PATHS = { tr: "/hizmet-paketleri", en: "/en/service-packages" } as const;
export const CONTACT_PATHS = { tr: "/iletisim", en: "/en/contact" } as const;

export type PackageGroupId = "ajans-full" | "seo" | "performans";

export interface ServicePackage {
    id: string;
    group: PackageGroupId;
    price: number; // aylık, TL, KDV hariç
    featured?: boolean;
    name: Record<Locale, string>;
    audience: Record<Locale, string>;
    features: Record<Locale, string[]>;
}

export interface PackageGroup {
    id: PackageGroupId;
    title: Record<Locale, string>;
    intro: Record<Locale, string>;
    note: Record<Locale, string>;
}

export const PACKAGE_GROUPS: PackageGroup[] = [
    {
        id: "ajans-full",
        title: { tr: "Ajans Full Paketleri", en: "Full-Service Agency Packages" },
        intro: {
            tr: "SEO, reklam yönetimi, sosyal medya ve raporlamayı tek ekipten alın. İşletmenizin ölçeğine ve bütçesine göre üç seviye.",
            en: "SEO, ad management, social media and reporting from one team. Three tiers by business size and budget.",
        },
        note: {
            tr: "Reklam bütçesi paket ücretine dahil değildir; doğrudan reklam platformuna ödenir.",
            en: "Ad spend is not included in the package fee; it is paid directly to the ad platform.",
        },
    },
    {
        id: "seo",
        title: { tr: "SEO Paketleri", en: "SEO Packages" },
        intro: {
            tr: "Teknik SEO, içerik ve otorite çalışmasıyla organik trafiği kalıcı olarak büyütün. Rekabet seviyenize göre seçin.",
            en: "Grow organic traffic for the long term with technical SEO, content and authority work. Choose by how competitive your market is.",
        },
        note: {
            tr: "SEO bir süreçtir; kimse belirli bir sıralamayı garanti edemez. Hedefleri ve ilerlemeyi her ay raporlarız.",
            en: "SEO takes time and nobody can guarantee a specific ranking. We set goals and report progress every month.",
        },
    },
    {
        id: "performans",
        title: { tr: "Performans Pazarlama Paketleri", en: "Performance Marketing Packages" },
        intro: {
            tr: "Google Ads, Meta Ads, TikTok, LinkedIn ve YouTube reklam yönetimi. Fiyat, yönettiğimiz platform sayısına göre belirlenir.",
            en: "Google Ads, Meta Ads, TikTok, LinkedIn and YouTube ad management. Pricing depends on how many platforms we manage.",
        },
        note: {
            tr: "Fiyatlar yönetim ücretidir; reklam bütçesi dahil değildir ve doğrudan reklam platformuna ödenir.",
            en: "Prices are management fees; ad spend is not included and is paid directly to the ad platform.",
        },
    },
];

export const PACKAGES: ServicePackage[] = [
    // ---- Ajans Full ----
    {
        id: "ajans-baslangic",
        group: "ajans-full",
        price: 18500,
        name: { tr: "Başlangıç", en: "Starter" },
        audience: { tr: "Küçük işletmeler ve sınırlı bütçeler için", en: "For small businesses and limited budgets" },
        features: {
            tr: [
                "Teknik SEO denetimi ve 10 anahtar kelime takibi",
                "Ayda 2 SEO uyumlu blog içeriği",
                "Tek platform reklam yönetimi (Google Ads veya Meta Ads)",
                "Instagram ve Facebook için ayda 8 paylaşım",
                "Google İşletme Profili optimizasyonu",
                "GA4 ve dönüşüm takibi kurulumu",
                "Aylık performans raporu",
            ],
            en: [
                "Technical SEO audit and tracking for 10 keywords",
                "2 SEO-friendly blog posts per month",
                "Ad management on one platform (Google Ads or Meta Ads)",
                "8 posts per month for Instagram and Facebook",
                "Google Business Profile optimization",
                "GA4 and conversion tracking setup",
                "Monthly performance report",
            ],
        },
    },
    {
        id: "ajans-buyume",
        group: "ajans-full",
        price: 30000,
        featured: true,
        name: { tr: "Büyüme", en: "Growth" },
        audience: { tr: "Orta ölçekli işletmeler ve orta bütçeler için", en: "For mid-sized businesses and mid-range budgets" },
        features: {
            tr: [
                "Kapsamlı SEO: 25 anahtar kelime, on-page optimizasyon",
                "Ayda 4 SEO uyumlu içerik",
                "Google Ads ve Meta Ads yönetimi (2 platform)",
                "Remarketing ve hedef kitle kurgusu",
                "Sosyal medyada ayda 12 paylaşım (gönderi ve Reels)",
                "Açılış sayfası (landing page) dönüşüm önerileri",
                "İki haftada bir rapor ve aylık strateji toplantısı",
            ],
            en: [
                "Comprehensive SEO: 25 keywords and on-page optimization",
                "4 SEO-friendly content pieces per month",
                "Google Ads and Meta Ads management (2 platforms)",
                "Remarketing and audience setup",
                "12 social media posts per month (posts and Reels)",
                "Landing page conversion recommendations",
                "Bi-weekly report and a monthly strategy meeting",
            ],
        },
    },
    {
        id: "ajans-kurumsal",
        group: "ajans-full",
        price: 55000,
        name: { tr: "Kurumsal", en: "Enterprise" },
        audience: { tr: "Büyük ölçekli işletmeler ve yüksek bütçeler için", en: "For large businesses and larger budgets" },
        features: {
            tr: [
                "İleri seviye SEO: 50 anahtar kelime, dijital PR ve backlink planı",
                "Ayda 8 SEO uyumlu içerik",
                "3 ve üzeri platformda reklam yönetimi (Google, Meta, TikTok, LinkedIn, YouTube)",
                "Sosyal medyada ayda 20 paylaşım ve içerik takvimi",
                "Çok dilli veya çok lokasyonlu yapı desteği",
                "Dönüşüm oranı optimizasyonu (CRO) ve A/B testleri",
                "Canlı Looker Studio paneli, haftalık rapor ve size özel hesap yöneticisi",
            ],
            en: [
                "Advanced SEO: 50 keywords, digital PR and a link-building plan",
                "8 SEO-friendly content pieces per month",
                "Ad management on 3+ platforms (Google, Meta, TikTok, LinkedIn, YouTube)",
                "20 social media posts per month with a content calendar",
                "Support for multilingual or multi-location setups",
                "Conversion rate optimization (CRO) and A/B tests",
                "Live Looker Studio dashboard, weekly report and a dedicated account manager",
            ],
        },
    },
    // ---- SEO ----
    {
        id: "seo-baslangic",
        group: "seo",
        price: 15000,
        name: { tr: "SEO Başlangıç", en: "SEO Starter" },
        audience: { tr: "Yeni siteler ve yerel işletmeler için", en: "For new sites and local businesses" },
        features: {
            tr: [
                "Teknik SEO denetimi ve önceliklendirilmiş düzeltme listesi",
                "15 anahtar kelime takibi",
                "10 sayfada on-page optimizasyon (title, meta, başlıklar)",
                "Ayda 2 SEO uyumlu içerik",
                "Search Console ve Google İşletme Profili yönetimi",
                "Aylık SEO raporu",
            ],
            en: [
                "Technical SEO audit and a prioritized fix list",
                "Tracking for 15 keywords",
                "On-page optimization for 10 pages (titles, meta, headings)",
                "2 SEO-friendly content pieces per month",
                "Search Console and Google Business Profile management",
                "Monthly SEO report",
            ],
        },
    },
    {
        id: "seo-profesyonel",
        group: "seo",
        price: 27500,
        featured: true,
        name: { tr: "SEO Profesyonel", en: "SEO Professional" },
        audience: { tr: "Rekabetli sektörlerde büyümek isteyenler için", en: "For growth in competitive industries" },
        features: {
            tr: [
                "40 anahtar kelime takibi",
                "Rakip ve içerik boşluğu analizi",
                "Ayda 4 SEO uyumlu içerik",
                "İç linkleme ve yapılandırılmış veri (schema) çalışması",
                "Core Web Vitals ve site hızı iyileştirme önerileri",
                "Aylık rapor ve strateji toplantısı",
            ],
            en: [
                "Tracking for 40 keywords",
                "Competitor and content gap analysis",
                "4 SEO-friendly content pieces per month",
                "Internal linking and structured data (schema) work",
                "Core Web Vitals and site speed recommendations",
                "Monthly report and strategy meeting",
            ],
        },
    },
    {
        id: "seo-kurumsal",
        group: "seo",
        price: 45000,
        name: { tr: "SEO Kurumsal", en: "SEO Enterprise" },
        audience: { tr: "Büyük, çok dilli ve e-ticaret siteleri için", en: "For large, multilingual and e-commerce sites" },
        features: {
            tr: [
                "100 anahtar kelime takibi",
                "Ayda 8 SEO uyumlu içerik",
                "Çok dilli SEO (hreflang) veya e-ticaret kategori SEO'su",
                "Dijital PR ve kaliteli backlink planı",
                "Yapay zeka aramalarında görünürlük (AI Overviews, GEO) çalışması",
                "İki haftada bir rapor ve öncelikli destek",
            ],
            en: [
                "Tracking for 100 keywords",
                "8 SEO-friendly content pieces per month",
                "Multilingual SEO (hreflang) or e-commerce category SEO",
                "Digital PR and a quality link-building plan",
                "Visibility work for AI search (AI Overviews, GEO)",
                "Bi-weekly report and priority support",
            ],
        },
    },
    // ---- Performans ----
    {
        id: "performans-tek-platform",
        group: "performans",
        price: 7000,
        name: { tr: "Tek Platform", en: "Single Platform" },
        audience: { tr: "Google Ads veya Meta Ads ile başlayanlar için", en: "For starting with Google Ads or Meta Ads" },
        features: {
            tr: [
                "1 reklam platformu (Google Ads veya Meta Ads)",
                "Hesap ve kampanya kurulumu veya mevcut hesabın devralınması",
                "Dönüşüm takibi kurulumu",
                "Teklif, bütçe ve reklam metni optimizasyonu",
                "Aylık performans raporu",
            ],
            en: [
                "1 ad platform (Google Ads or Meta Ads)",
                "Account and campaign setup, or taking over an existing account",
                "Conversion tracking setup",
                "Bid, budget and ad copy optimization",
                "Monthly performance report",
            ],
        },
    },
    {
        id: "performans-iki-platform",
        group: "performans",
        price: 13500,
        featured: true,
        name: { tr: "İki Platform", en: "Two Platforms" },
        audience: { tr: "Arama ve sosyal reklamları birlikte yönetmek için", en: "For running search and social ads together" },
        features: {
            tr: [
                "Google Ads ve Meta Ads yönetimi",
                "Remarketing ve benzer kitle kurgusu",
                "Reklam metni ve görsel A/B testleri",
                "Kanallar arası bütçe dağılımı önerileri",
                "Aylık rapor ve değerlendirme toplantısı",
            ],
            en: [
                "Google Ads and Meta Ads management",
                "Remarketing and lookalike audience setup",
                "Ad copy and creative A/B tests",
                "Cross-channel budget recommendations",
                "Monthly report and review meeting",
            ],
        },
    },
    {
        id: "performans-cok-platform",
        group: "performans",
        price: 20000,
        name: { tr: "3+ Platform", en: "3+ Platforms" },
        audience: { tr: "Çok kanallı ve yüksek bütçeli kampanyalar için", en: "For multi-channel, higher-budget campaigns" },
        features: {
            tr: [
                "3 ve üzeri platform: Google, Meta, TikTok, LinkedIn, YouTube",
                "Kanallar arası bütçe ve teklif optimizasyonu",
                "Performance Max ve Advantage+ kampanya yönetimi",
                "Canlı Looker Studio performans paneli",
                "İki haftada bir rapor ve strateji toplantısı",
            ],
            en: [
                "3+ platforms: Google, Meta, TikTok, LinkedIn, YouTube",
                "Cross-channel budget and bid optimization",
                "Performance Max and Advantage+ campaign management",
                "Live Looker Studio performance dashboard",
                "Bi-weekly report and strategy meeting",
            ],
        },
    },
];

export function getPackage(id: string | null | undefined): ServicePackage | undefined {
    if (!id) return undefined;
    return PACKAGES.find((p) => p.id === id);
}

export function getGroup(id: PackageGroupId): PackageGroup {
    return PACKAGE_GROUPS.find((g) => g.id === id)!;
}

export function formatPrice(price: number, locale: Locale): string {
    return locale === "tr"
        ? `${price.toLocaleString("tr-TR")} ₺`
        : `TRY ${price.toLocaleString("en-US")}`;
}

export const PRICE_SUFFIX: Record<Locale, string> = { tr: "/ay + KDV", en: "/month + VAT" };

/** İletişim formuna yazılacak hazır konu ve mesaj. */
export function packageInquiry(pkg: ServicePackage, locale: Locale): { subject: string; message: string } {
    const group = getGroup(pkg.group);
    const fullName = `${pkg.name[locale]} (${group.title[locale]})`;
    const price = `${formatPrice(pkg.price, locale)} ${PRICE_SUFFIX[locale]}`;
    const features = pkg.features[locale].map((f) => `- ${f}`).join("\n");

    if (locale === "tr") {
        return {
            subject: `Paket talebi: ${fullName}`,
            message:
                `Merhaba, ${fullName} paketiyle ilgileniyorum.\n\n` +
                `Paket: ${pkg.name.tr}\nFiyat: ${price}\n\nPaket içeriği:\n${features}\n\n` +
                `Web sitem / işletmem hakkında kısa bilgi:\n`,
        };
    }
    return {
        subject: `Package request: ${fullName}`,
        message:
            `Hello, I'm interested in the ${fullName} package.\n\n` +
            `Package: ${pkg.name.en}\nPrice: ${price}\n\nIncluded:\n${features}\n\n` +
            `A few words about my website / business:\n`,
    };
}
