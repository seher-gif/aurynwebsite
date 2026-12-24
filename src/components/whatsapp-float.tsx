"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { WHATSAPP_URL } from "@/lib/whatsapp";

/** Tüm herkese açık sayfalarda görünür (layout.tsx); yönetim ve giriş ekranlarında gizlidir. */
export function WhatsAppFloat() {
    const pathname = usePathname() ?? "";
    if (/^\/(admin|login)(\/|$)/.test(pathname)) return null;
    const isEnglish = /^\/en(\/|$)/.test(pathname);

    return (
        <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full shadow-lg hover:scale-110 transition-all"
            aria-label={isEnglish ? "Contact us on WhatsApp" : "WhatsApp ile iletişime geç"}
        >
            <Image
                src="/whatsapp-gradient.jpg"
                alt="WhatsApp"
                width={64}
                height={64}
                className="h-full w-full rounded-full object-cover"
                unoptimized
            />
        </a>
    );
}
