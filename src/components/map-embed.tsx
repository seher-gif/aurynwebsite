"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

/** Google Haritalar üçüncü taraf çerezi bırakabildiği için yalnızca ziyaretçi isteyince yüklenir. */
export function MapEmbed({ src, title, label, note }: { src: string; title: string; label: string; note: string }) {
    const [open, setOpen] = useState(false);
    if (open) {
        return <iframe src={src} title={title} width="100%" height="300" style={{ border: 0 }} allowFullScreen referrerPolicy="no-referrer-when-downgrade" />;
    }
    return (
        <button type="button" onClick={() => setOpen(true)} className="flex h-[300px] w-full flex-col items-center justify-center gap-2 bg-white/5 p-6 text-center text-white hover:bg-white/10 transition-colors">
            <MapPin className="h-8 w-8 text-auryn-magenta" aria-hidden="true" />
            <span className="font-semibold">{label}</span>
            <span className="text-xs text-gray-400">{note}</span>
        </button>
    );
}
