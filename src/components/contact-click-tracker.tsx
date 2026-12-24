"use client";

import { useEffect } from "react";
import { contactEventFor, trackEvent } from "@/lib/analytics";

/** Sitedeki tüm telefon ve WhatsApp bağlantılarının tıklamalarını GA4'e bildirir. */
export function ContactClickTracker() {
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const link = e.target instanceof Element ? e.target.closest("a[href]") : null;
            const event = link && contactEventFor(link.getAttribute("href") ?? "");
            const path = window.location.pathname;
            if (!event || /^\/admin(\/|$)/.test(path)) return;
            trackEvent(event, { page_path: path });
        };
        // capture: bağlantı kendi olayını durdursa bile sayılır
        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, []);

    return null;
}
