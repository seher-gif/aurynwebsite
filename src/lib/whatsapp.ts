import type { Locale } from "@/lib/i18n/routes";

const WHATSAPP_NUMBER = "905468777358";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/** Mesaj kutusu hazır metinle açılır; ziyaretçi göndermeden önce değiştirebilir. */
export function whatsappUrl(locale: Locale): string {
    const text = locale === "tr"
        ? "Merhaba, web sitenizden yazıyorum. Dijital pazarlama hakkında bilgi almak istiyorum."
        : "Hello, I found you through your website. I would like to know more about your digital marketing services.";
    return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}
