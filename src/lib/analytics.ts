type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

/** GA4'e etkinlik gönderir. Kişisel veri (ad, e-posta, telefon, mesaj) göndermeyin. */
export function trackEvent(name: string, params: Record<string, string> = {}) {
    try {
        (window as GtagWindow).gtag?.("event", name, params);
    } catch {
        // Ölçüm hatası sitenin çalışmasını etkilememeli
    }
}

/** Talebin geldiği paket/konu/plan. Reklam kimliği gibi diğer URL parametreleri dahil edilmez. */
export function leadSource(search: string, fallback: string) {
    const params = new URLSearchParams(search);
    const key = ["paket", "konu", "plan"].find((k) => params.get(k));
    return key ? `${key}=${params.get(key)}`.slice(0, 100) : fallback;
}

/** Bağlantının iletişim türü; iletişim bağlantısı değilse null. */
export function contactEventFor(href: string): "phone_click" | "whatsapp_click" | null {
    if (/^tel:/i.test(href)) return "phone_click";
    if (/^whatsapp:/i.test(href) || /^https?:\/\/(wa\.me|(api|web|www)\.whatsapp\.com)(\/|\?|$)/i.test(href)) return "whatsapp_click";
    return null;
}
