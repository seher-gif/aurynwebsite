import { prisma } from "@/lib/prisma";

/**
 * Türkçe blog yazılarının altındaki hizmet ve yazı linkleri.
 * Her kümede yazılar halka gibi bağlanır: yazı, listede kendinden sonraki dört yazıya link verir.
 * Böylece kümedeki her yazı eşit sayıda iç link alır.
 */

export type RelatedLink = { label: string; href: string };

type Cluster = { services: RelatedLink[]; posts: string[] };

const SEO: RelatedLink = { label: "SEO ajansı hizmetimiz", href: "/hizmetler/seo-optimizasyonu" };
const ANALYSIS: RelatedLink = { label: "Ücretsiz SEO analizi", href: "/seo-analizi" };
const HEALTH_SEO: RelatedLink = { label: "Sağlık turizmi SEO hizmeti", href: "/saglik-turizmi/seo" };
const HEALTH: RelatedLink = { label: "Sağlık turizmi dijital pazarlama", href: "/hizmetler/saglik-turizmi-dijital-pazarlama" };
const GOOGLE_ADS: RelatedLink = { label: "Google Ads yönetimi", href: "/hizmetler/google-ads-yonetimi" };
const PERFORMANCE: RelatedLink = { label: "Performans pazarlama ve reklam yönetimi", href: "/performans-pazarlama-reklam-yonetimi" };
const META: RelatedLink = { label: "Meta reklam yönetimi", href: "/hizmetler/meta-ads" };
const TIKTOK: RelatedLink = { label: "TikTok reklam yönetimi", href: "/hizmetler/tiktok-reklamlari" };
const SOCIAL: RelatedLink = { label: "Sosyal medya yönetimi", href: "/hizmetler/sosyal-medya-yonetimi" };
const CONTENT: RelatedLink = { label: "İçerik pazarlaması hizmeti", href: "/hizmetler/icerik-pazarlamasi" };
const ANALYTICS: RelatedLink = { label: "Raporlama ve analiz hizmeti", href: "/hizmetler/raporlama-analiz" };
const ECOMMERCE_SEO: RelatedLink = { label: "E-ticaret SEO hizmeti", href: "/e-ticaret/seo" };
const STRATEGY: RelatedLink = { label: "Dijital strateji danışmanlığı", href: "/dijital-strateji-buyume-danismanligi" };
const ISTANBUL: RelatedLink = { label: "İstanbul dijital pazarlama ajansı", href: "/istanbul-dijital-pazarlama-ajansi" };
const ANTALYA: RelatedLink = { label: "Antalya dijital pazarlama ajansı", href: "/antalya-dijital-pazarlama-ajansi" };

const CLUSTERS = {
    seo: {
        services: [SEO, ANALYSIS],
        posts: [
            "seo-nedir-nasil-yapilir",
            "anahtar-kelime-arastirmasi-nasil-yapilir",
            "seo-ajansi-nasil-secilir",
            "topikal-otorite-nedir-nasil-insa-edilir",
            "title-ve-meta-description-nasil-yazilir",
            "core-web-vitals-seo-etkisi",
            "teknik-seo-denetimi-nasil-yapilir",
            "google-isletme-profili-yerel-seo",
            "seo-calismasi-ne-kadar-surer",
            "site-ici-linkleme-nasil-yapilir",
            "anahtar-kelime-kanibalizasyonu-nedir",
            "site-hizi-optimizasyonu-pratik-rehber",
            "google-search-console-nasil-kullanilir",
            "backlink-nedir-kaliteli-backlink-nasil-alinir",
            "eeat-nedir-nasil-guclendirilir",
            "schema-markup-yapilandirilmis-veri-rehberi",
            "301-yonlendirme-ve-canonical-farki",
            "robots-txt-ve-sitemap-xml-rehberi",
            "meta-keywords-etiketi-google-kullanir-mi",
            "google-core-update-nedir-trafik-dustuyse-ne-yapilir",
            "google-ai-overviews-ai-mode-seo",
            "geo-nedir-yapay-zeka-aramalarinda-gorunur-olmak",
            "e-ticaret-seo-kontrol-listesi",
        ],
    },
    health: {
        services: [HEALTH_SEO, HEALTH],
        posts: [
            "saglik-turizmi-seo-rehberi",
            "saglik-turizmi-cok-dilli-seo-hreflang",
            "saglik-turizmi-reklam-kurallari-google-meta",
            "google-isletme-profili-yerel-seo",
            "eeat-nedir-nasil-guclendirilir",
        ],
    },
    ads: {
        services: [GOOGLE_ADS, PERFORMANCE],
        posts: [
            "google-ads-nedir-nasil-calisir-maliyet",
            "google-ads-butce-optimizasyonu",
            "google-ads-kalite-puani-nedir",
            "donusum-orani-optimizasyonu-temelleri",
            "performance-max-kampanyalari-rehberi",
            "google-analytics-4-kurulum-rehberi",
            "google-ads-donusum-takibi-gtm-ga4-kurulum",
            "landing-page-nedir-yuksek-donusumlu-acilis-sayfasi",
            "remarketing-yeniden-pazarlama-nedir",
            "marka-aramalari-icin-google-ads-reklam-vermeli-mi",
            "google-merchant-center-shopping-reklamlari-rehberi",
        ],
    },
    social: {
        services: [SOCIAL, META],
        posts: [
            "meta-ads-hedefleme-stratejileri",
            "sosyal-medya-icerik-takvimi-olusturma",
            "tiktok-spark-ads-nedir-nasil-kullanilir",
            "b2b-sirketler-icin-linkedin-stratejisi",
            "meta-advantage-plus-kampanyalari-nedir",
            "instagram-algoritmasi-nasil-calisir",
        ],
    },
    strategy: {
        services: [STRATEGY, ANTALYA],
        posts: [
            "dijital-pazarlama-nedir-kanallar-nasil-baslanir",
            "dijital-pazarlama-butcesi-nasil-belirlenir",
            "web-sitesi-trafigi-nasil-artirilir",
            "icerik-pazarlamasi-stratejisi-nasil-olusturulur",
            "seo-uyumlu-icerik-nasil-yazilir",
            "b2b-dijital-pazarlama-stratejisi-endustriyel-firmalar",
            "e-posta-pazarlamasi-gmail-kurallari-ve-iys",
        ],
    },
} satisfies Record<string, Cluster>;

/** Kümenin genel hizmetleri yerine yazının konusuna daha yakın olanlar. */
const SERVICE_OVERRIDES: Record<string, RelatedLink[]> = {
    "tiktok-spark-ads-nedir-nasil-kullanilir": [TIKTOK, SOCIAL],
    "meta-ads-hedefleme-stratejileri": [META, PERFORMANCE],
    "meta-advantage-plus-kampanyalari-nedir": [META, PERFORMANCE],
    "b2b-sirketler-icin-linkedin-stratejisi": [ISTANBUL, SOCIAL],
    "b2b-dijital-pazarlama-stratejisi-endustriyel-firmalar": [ISTANBUL, STRATEGY],
    "e-ticaret-seo-kontrol-listesi": [ECOMMERCE_SEO, ANALYSIS],
    "google-analytics-4-kurulum-rehberi": [ANALYTICS, GOOGLE_ADS],
    "google-ads-donusum-takibi-gtm-ga4-kurulum": [ANALYTICS, GOOGLE_ADS],
    "google-isletme-profili-yerel-seo": [SEO, ANTALYA],
    "icerik-pazarlamasi-stratejisi-nasil-olusturulur": [CONTENT, SEO],
    "seo-uyumlu-icerik-nasil-yazilir": [CONTENT, SEO],
};

const RELATED_POST_COUNT = 4;

/** Listede olmayan yeni yazılar için küme, yazının kategorisinden seçilir. */
function clusterForCategory(category: string | null): Cluster {
    const c = (category ?? "").toLocaleLowerCase("tr");
    if (c.includes("sağlık")) return CLUSTERS.health;
    if (c.includes("google ads") || c.includes("analiz")) return CLUSTERS.ads;
    if (c.includes("meta") || c.includes("sosyal")) return CLUSTERS.social;
    if (c.includes("seo")) return CLUSTERS.seo;
    return CLUSTERS.strategy;
}

function relatedSlugs(cluster: Cluster, slug: string): string[] {
    const { posts } = cluster;
    const start = posts.indexOf(slug) + 1;
    const ring = [...posts.slice(start), ...posts.slice(0, start)];
    return ring.filter((s) => s !== slug).slice(0, RELATED_POST_COUNT);
}

export async function getRelatedLinks(slug: string, category: string | null) {
    const clusters: Cluster[] = Object.values(CLUSTERS);
    // Bazı yazılar iki kümede de geçer; ilk eşleşen küme yazının asıl kümesidir.
    const cluster = clusters.find((c) => c.posts.includes(slug)) ?? clusterForCategory(category);
    const slugs = relatedSlugs(cluster, slug);

    const found = await prisma.post.findMany({
        where: { slug: { in: slugs }, published: true },
        select: { slug: true, title: true },
    });
    const titles = new Map(found.map((p) => [p.slug, p.title]));

    return {
        services: SERVICE_OVERRIDES[slug] ?? cluster.services,
        posts: slugs.flatMap((s) => {
            const title = titles.get(s);
            return title ? [{ label: title, href: `/blog/${s}` }] : [];
        }),
    };
}
