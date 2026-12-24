import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PRICE_SUFFIX, formatPrice, getPackage } from "@/lib/packages";

export type Card = { id: string; name: string; audience: string; price: string; features: string[] };

export function PackageCards({ title, intro, cards }: { title: string; intro: string; cards: Card[] }) {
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

/** /hizmet-paketleri sayfasındaki fiyatlı paketleri kart olarak döndürür. */
export function pricedCards(ids: string[]): Card[] {
    return ids.flatMap((id) => {
        const p = getPackage(id);
        if (!p) return [];
        return [{ id, name: p.name.tr, audience: p.audience.tr, price: `${formatPrice(p.price, "tr")} ${PRICE_SUFFIX.tr}`, features: p.features.tr }];
    });
}
