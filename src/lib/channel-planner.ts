/** Kanal Seçici: sektör, hedef ve aylık reklam bütçesine göre kural tabanlı ön öneri. */

export const PLAN_SECTORS = { eticaret: "E-ticaret", otel: "Otel & Turizm", saglik: "Sağlık Turizmi", hizmet: "Hizmet & B2B" } as const;
export const PLAN_GOALS = { donusum: "Satış, rezervasyon veya başvuru", bilinirlik: "Bilinirlik ve yeni kitle", yurtdisi: "Yurt dışına açılmak" } as const;
export const PLAN_BUDGETS = { dusuk: "50.000 ₺ altı", orta: "50.000 – 200.000 ₺", yuksek: "200.000 ₺ üzeri" } as const;

export type PlanSector = keyof typeof PLAN_SECTORS;
export type PlanGoal = keyof typeof PLAN_GOALS;
export type PlanBudget = keyof typeof PLAN_BUDGETS;

const CHANNELS = {
    google: ["Google Ads", "/hizmetler/google-ads-yonetimi", "Sizi arayan, karara yakın kişiler"],
    meta: ["Meta Ads", "/hizmetler/meta-ads", "Instagram ve Facebook'ta keşif ve yeniden pazarlama"],
    tiktok: ["TikTok Ads", "/hizmetler/tiktok-reklamlari", "Kısa videoyla yeni kitle"],
    seo: ["SEO", "/hizmetler/seo-optimizasyonu", "Reklam harcamadan biriken organik talep"],
    geo: ["GEO", "/blog/geo-nedir-yapay-zeka-aramalarinda-gorunur-olmak", "Yapay zeka aramalarında kaynak olmak"],
    chatgpt: ["ChatGPT Reklamları", "/hizmetler/chatgpt-reklamlari", "Sohbet içinde araştırma yapan kişiler; test bütçesiyle"],
    hotelads: ["Google Hotel Ads", "/reklam-platformlari/google-hotel-ads", "Oda fiyatı karşılaştıran misafir"],
    koddi: ["Koddi", "/reklam-platformlari/koddi", "Büyük ölçekte metasearch yönetimi"],
    yandex: ["Yandex", "/reklam-platformlari/yandex-reklamlari", "Rusça konuşan pazarlar"],
    taboola: ["Taboola", "/reklam-platformlari/taboola-reklamlari", "Yayıncı sitelerinde içerikle keşif"],
    programatik: ["Programatik", "/reklam-platformlari/programatik-reklam", "Video ve görüntülü geniş erişim"],
    dv360: ["DV360", "/reklam-platformlari/dv360", "Kontrollü envanter ve bağlantılı TV"],
} as const;

type Key = keyof typeof CHANNELS;

// Öncelik sırasıyla; bütçe büyüdükçe listeden daha fazlası alınır.
const PRIORITY: Record<PlanSector, Record<PlanGoal, Key[]>> = {
    eticaret: {
        donusum: ["google", "meta", "tiktok", "taboola", "programatik"],
        bilinirlik: ["meta", "tiktok", "taboola", "programatik", "dv360"],
        yurtdisi: ["google", "meta", "tiktok", "yandex", "taboola"],
    },
    otel: {
        donusum: ["hotelads", "google", "meta", "yandex", "koddi"],
        bilinirlik: ["meta", "tiktok", "taboola", "programatik", "dv360"],
        yurtdisi: ["hotelads", "google", "yandex", "meta", "programatik"],
    },
    saglik: {
        donusum: ["google", "seo", "meta", "geo", "yandex"],
        bilinirlik: ["meta", "tiktok", "google", "taboola", "programatik"],
        yurtdisi: ["seo", "google", "meta", "yandex", "geo"],
    },
    hizmet: {
        donusum: ["google", "seo", "meta", "chatgpt", "taboola"],
        bilinirlik: ["meta", "tiktok", "taboola", "programatik", "dv360"],
        yurtdisi: ["seo", "google", "meta", "chatgpt", "yandex"],
    },
};

const COUNT: Record<PlanBudget, number> = { dusuk: 2, orta: 3, yuksek: 5 };

export function buildPlan(sector: PlanSector, goal: PlanGoal, budget: PlanBudget) {
    const channels = PRIORITY[sector][goal].slice(0, COUNT[budget]).map((key) => {
        const [name, href, why] = CHANNELS[key];
        return { name, href, why };
    });
    const notes: string[] = [];
    if (budget === "dusuk") notes.push("Bu bütçeyi ikiden fazla kanala bölmek öğrenmeyi yavaşlatır.");
    if (sector === "saglik") notes.push("Sağlık reklamlarında platform ve ülkeye göre kısıtlar vardır; kampanyadan önce kontrol ederiz.");
    return { channels, notes };
}

/** ?plan=eticaret.donusum.orta → iletişim formuna hazır konu ve mesaj. */
export function planInquiry(key: string | null): { subject: string; message: string } | undefined {
    const [sector, goal, budget] = (key ?? "").split(".");
    if (!Object.hasOwn(PLAN_SECTORS, sector) || !Object.hasOwn(PLAN_GOALS, goal ?? "") || !Object.hasOwn(PLAN_BUDGETS, budget ?? "")) return undefined;
    const s = sector as PlanSector, g = goal as PlanGoal, b = budget as PlanBudget;
    const list = buildPlan(s, g, b).channels.map((c) => `- ${c.name}`).join("\n");
    return {
        subject: `Kanal planı talebi: ${PLAN_SECTORS[s]}`,
        message:
            `Merhaba, Kanal Seçici'de şu planı oluşturdum, üzerinden birlikte geçmek istiyorum.\n\n` +
            `Sektör: ${PLAN_SECTORS[s]}\nHedef: ${PLAN_GOALS[g]}\nAylık reklam bütçesi: ${PLAN_BUDGETS[b]}\n\nÖnerilen kanallar:\n${list}\n\n` +
            `Web sitem / işletmem hakkında kısa bilgi:\n`,
    };
}
