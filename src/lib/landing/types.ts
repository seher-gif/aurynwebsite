import type { Tier } from "@/lib/sector-tiers";

export interface LandingContent {
    slug: string;
    metaTitle: string;
    metaDesc: string;
    h1: string;
    intro: string;
    /** Sayfanın ana sorusu ve 2-3 cümlelik net yanıtı (arama ve yapay zeka yanıtları için). */
    quick: { q: string; a: string };
    sections: { h2: string; text?: string; bullets?: string[]; cards?: [title: string, text: string, href?: string][] }[];
    table?: { h2: string; head: string[]; rows: string[][]; note?: string };
    /** hizmet-paketleri sayfasındaki fiyatlı paketler */
    packages?: { title: string; intro: string; ids: string[] };
    /** fiyatı görüşmede belirlenen paketler */
    tiers?: { title: string; intro: string; items: Tier[] };
    steps?: [title: string, text: string][];
    faq: [question: string, answer: string][];
    sources?: [label: string, url: string][];
    related?: [label: string, href: string][];
}
