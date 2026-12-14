import Link from "next/link";
import { ArrowRight, CheckCircle, ChevronDown, ExternalLink } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/seo/schema";
import { PRICE_SUFFIX, formatPrice, getPackage } from "@/lib/packages";
import type { LandingContent } from "@/lib/landing/types";

/** Açılır menülerdeki alt sayfalar ve reklam platformu sayfaları için ortak şablon (Türkçe). */

const UPDATED = "Aralık 2026";

type Card = { id: string; name: string; audience: string; price: string; features: string[] };

function PackageCards({ title, intro, cards }: { title: string; intro: string; cards: Card[] }) {
    return (
        <section className="py-14">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">{title}</h2>
                <p className="text-gray-400 mb-8 max-w-3xl">{intro}</p>
                <div className="grid md:grid-cols-3 gap-6">
                    {cards.map((card) => (
                        <div key={card.id} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                            <h3 className="text-xl font-bold text-white">{card.name}</h3>
                            <p className="mt-1 text-sm text-gray-400">{card.audience}</p>
                            <p className="mt-4 text-lg font-semibold text-auryn-magenta">{card.price}</p>
                            <ul className="mt-4 mb-6 space-y-2 flex-1">
                                {card.features.map((f) => (
                                    <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                                        <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0 text-auryn-magenta" aria-hidden="true" />
                                        <span>{f}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button className="w-full bg-gradient-to-r from-auryn-magenta to-auryn-purple text-white border-0" asChild>
                                <Link href={`/iletisim?paket=${card.id}#form`}>Bu paketi seç</Link>
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function LandingPage({
    content: c,
    path,
    parent,
    siblings = [],
    topic,
    children,
}: {
    content: LandingContent;
    path: string;
    parent: { name: string; path: string };
    siblings?: { title: string; href: string }[];
    topic: string;
    children?: React.ReactNode;
}) {
    const contactHref = `/iletisim?konu=${topic}#form`;
    const priced: Card[] = (c.packages?.ids ?? []).flatMap((id) => {
        const p = getPackage(id);
        if (!p) return [];
        return [{ id, name: p.name.tr, audience: p.audience.tr, price: `${formatPrice(p.price, "tr")} ${PRICE_SUFFIX.tr}`, features: p.features.tr }];
    });

    return (
        <div className="bg-black min-h-screen text-white">
            <JsonLd data={breadcrumbSchema([{ name: "Anasayfa", path: "/" }, parent, { name: c.h1, path }])} />
            <JsonLd data={serviceSchema({ locale: "tr", name: c.h1, description: c.metaDesc, path, serviceType: c.metaTitle })} />
            <JsonLd data={faqSchema(c.faq.map(([question, answer]) => ({ question, answer })))} />
            <WhatsAppFloat />
            <Header />

            <main>
                <section className="relative pt-32 pb-12">
                    <div className="absolute inset-0 bg-gradient-to-br from-auryn-purple/20 via-black to-auryn-magenta/10"></div>
                    <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
                        <nav aria-label="Sayfa yolu" className="text-sm text-gray-400 mb-6">
                            <Link href="/" className="hover:text-white">Anasayfa</Link>
                            <span className="mx-2">/</span>
                            <Link href={parent.path} className="hover:text-white">{parent.name}</Link>
                        </nav>
                        <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">{c.h1}</h1>
                        <p className="text-lg text-gray-300 mb-8">{c.intro}</p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="bg-gradient-to-r from-auryn-magenta to-auryn-purple text-white" asChild>
                                <Link href={contactHref}>
                                    Teklif Alın
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white/10" asChild>
                                <Link href="/seo-analizi">Ücretsiz SEO Analizi</Link>
                            </Button>
                        </div>
                    </div>
                </section>

                <section className="py-8">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8">
                        <div className="rounded-2xl border border-auryn-magenta/40 bg-auryn-magenta/10 p-6 md:p-8">
                            <h2 className="text-xl md:text-2xl font-bold text-white mb-3">{c.quick.q}</h2>
                            <p className="text-gray-200">{c.quick.a}</p>
                            <p className="mt-4 text-xs text-gray-400">Auryn Dijital · Güncelleme: {UPDATED}</p>
                        </div>
                    </div>
                </section>

                {c.sections.map((s) => (
                    <section key={s.h2} className="py-10">
                        <div className="max-w-4xl mx-auto px-6 lg:px-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-5">{s.h2}</h2>
                            {s.text && <p className="text-gray-300 mb-5">{s.text}</p>}
                            {s.bullets && (
                                <ul className="space-y-3">
                                    {s.bullets.map((b) => (
                                        <li key={b} className="flex items-start gap-3 text-gray-300">
                                            <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0 text-auryn-magenta" aria-hidden="true" />
                                            <span>{b}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                            {s.cards && (
                                <div className="grid sm:grid-cols-2 gap-5">
                                    {s.cards.map(([title, text, href]) => {
                                        const body = (
                                            <>
                                                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                                                <p className="text-sm text-gray-300">{text}</p>
                                            </>
                                        );
                                        const className = "block rounded-2xl border border-gray-700 bg-gray-800/50 p-6";
                                        return href
                                            ? <Link key={title} href={href} className={`${className} hover:border-auryn-magenta/60 transition-colors`}>{body}</Link>
                                            : <div key={title} className={className}>{body}</div>;
                                    })}
                                </div>
                            )}
                        </div>
                    </section>
                ))}

                {children}

                {c.table && (
                    <section className="py-10">
                        <div className="max-w-4xl mx-auto px-6 lg:px-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-5">{c.table.h2}</h2>
                            <div className="overflow-x-auto rounded-2xl border border-white/10">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-white/5">
                                        <tr>{c.table.head.map((h) => <th key={h} scope="col" className="p-4 font-semibold text-white">{h}</th>)}</tr>
                                    </thead>
                                    <tbody>
                                        {c.table.rows.map((row) => (
                                            <tr key={row[0]} className="border-t border-white/10">
                                                {row.map((cell, i) => <td key={i} className={`p-4 align-top ${i === 0 ? "font-semibold text-white" : "text-gray-300"}`}>{cell}</td>)}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            {c.table.note && <p className="mt-3 text-sm text-gray-500">{c.table.note}</p>}
                        </div>
                    </section>
                )}

                {c.packages && (
                    <PackageCards title={c.packages.title} intro={c.packages.intro} cards={priced} />
                )}
                {c.tiers && (
                    <PackageCards
                        title={c.tiers.title}
                        intro={c.tiers.intro}
                        cards={c.tiers.items.map((t) => ({ ...t, price: "Fiyat kapsama göre belirlenir" }))}
                    />
                )}

                {c.steps && (
                    <section className="py-10">
                        <div className="max-w-4xl mx-auto px-6 lg:px-8">
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-5">Nasıl Çalışıyoruz?</h2>
                            <ol className="space-y-4">
                                {c.steps.map(([title, text], i) => (
                                    <li key={title} className="rounded-2xl border border-gray-700 bg-gray-800/50 p-6">
                                        <h3 className="text-lg font-bold text-white mb-1">{i + 1}. {title}</h3>
                                        <p className="text-gray-300">{text}</p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </section>
                )}

                <section className="py-10">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-5">Sıkça Sorulan Sorular</h2>
                        <div className="space-y-4">
                            {c.faq.map(([question, answer]) => (
                                <details key={question} className="group bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
                                    <summary className="flex items-center justify-between p-6 cursor-pointer text-white font-semibold">
                                        <span>{question}</span>
                                        <ChevronDown className="h-5 w-5 flex-shrink-0 ml-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                                    </summary>
                                    <div className="px-6 pb-6 text-gray-300">{answer}</div>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {(c.sources || c.related || siblings.length > 0) && (
                    <section className="py-10">
                        <div className="max-w-4xl mx-auto px-6 lg:px-8 space-y-10">
                            {c.sources && (
                                <div>
                                    <h2 className="text-xl font-bold text-white mb-4">Kaynaklar</h2>
                                    <ul className="space-y-2">
                                        {c.sources.map(([label, url]) => (
                                            <li key={url}>
                                                <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-auryn-magenta">
                                                    <ExternalLink className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                                                    {label}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {c.related && (
                                <div>
                                    <h2 className="text-xl font-bold text-white mb-4">İlgili Rehberler</h2>
                                    <ul className="space-y-2">
                                        {c.related.map(([label, href]) => (
                                            <li key={href}>
                                                <Link href={href} className="inline-flex items-center text-gray-300 hover:text-auryn-magenta">
                                                    <ArrowRight className="h-4 w-4 mr-2 flex-shrink-0 text-auryn-magenta" aria-hidden="true" />
                                                    {label}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {siblings.length > 0 && (
                                <div>
                                    <h2 className="text-xl font-bold text-white mb-4">{parent.name} altındaki diğer hizmetler</h2>
                                    <div className="flex flex-wrap gap-3">
                                        {siblings.map((s) => (
                                            <Link key={s.href} href={s.href} className="rounded-full border border-white/15 px-4 py-2 text-sm text-gray-300 hover:border-auryn-magenta hover:text-white">
                                                {s.title}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                <section className="py-16 bg-gradient-to-r from-auryn-magenta to-auryn-purple">
                    <div className="max-w-4xl mx-auto px-6 text-center">
                        <h2 className="text-3xl font-bold text-white mb-4">İhtiyacınızı birlikte netleştirelim</h2>
                        <p className="text-lg text-white/90 mb-8">Bilgilerinizi bırakın; ekibimiz sizinle doğrudan iletişime geçsin.</p>
                        <Button size="lg" className="bg-white text-auryn-magenta hover:bg-gray-100" asChild>
                            <Link href={contactHref}>
                                Bize Ulaşın
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
