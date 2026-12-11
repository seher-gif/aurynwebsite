import Link from "next/link";
import { ArrowRight, BarChart2, Check, ChevronDown, Layers, Search } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/seo/schema";
import { SITE_URL } from "@/lib/seo/site";
import type { Locale } from "@/lib/i18n/routes";
import {
    CONTACT_PATHS,
    PACKAGE_GROUPS,
    PACKAGES,
    PACKAGES_PATHS,
    PRICE_SUFFIX,
    formatPrice,
    type PackageGroupId,
} from "@/lib/packages";

const GROUP_ICONS: Record<PackageGroupId, typeof Layers> = {
    "ajans-full": Layers,
    seo: Search,
    performans: BarChart2,
};

const STRINGS = {
    tr: {
        home: "Anasayfa",
        crumb: "Hizmet Paketleri",
        eyebrow: "Şeffaf fiyatlandırma",
        h1Lead: "Dijital Pazarlama ve SEO",
        h1Highlight: "Hizmet Paketleri",
        intro:
            "İşletmenizin ölçeğine ve hedefine uygun paketi seçin. Paketi seçtiğinizde bilgileriniz hazır bir formla bize ulaşır; ekibimiz sizinle doğrudan iletişime geçerek ihtiyacınızı netleştirir.",
        jump: "Paket türü",
        popular: "En çok tercih edilen",
        choose: "Bu paketi seç",
        priceNote: "Tüm fiyatlar aylıktır ve KDV hariçtir.",
        disclaimer:
            "Paket içerikleri ve fiyatlar bilgilendirme amaçlıdır. Kesin kapsam ve fiyat, ihtiyaç analizinin ardından size sunulan yazılı teklifle netleşir.",
        customTitle: "Size özel bir kapsam mı gerekiyor?",
        customText: "Birden fazla marka, çok dilli site veya farklı bir hizmet kombinasyonu için ihtiyacınıza göre özel teklif hazırlayalım.",
        customCta: "Özel teklif isteyin",
        stepsTitle: "Paket seçtikten sonra ne olur?",
        steps: [
            { title: "Paketi seçin", text: "Seçtiğiniz paketin içeriği iletişim formuna otomatik olarak eklenir." },
            { title: "Bilgilerinizi bırakın", text: "Adınızı, iletişim bilgilerinizi ve web sitenizi yazıp formu gönderin." },
            { title: "Sizi arayalım", text: "Ekibimiz sizinle doğrudan iletişime geçer, sitenizi inceler ve yazılı teklif sunar." },
        ],
        faqTitle: "Hizmet Paketleri Hakkında Sıkça Sorulan Sorular",
        faq: [
            {
                question: "Paket fiyatlarına reklam bütçesi dahil mi?",
                answer: "Hayır. Paket ücretleri ajans hizmet bedelidir. Google, Meta veya diğer platformlardaki reklam bütçesi ayrıca belirlenir ve doğrudan reklam platformuna ödenir.",
            },
            {
                question: "Fiyatlara KDV dahil mi?",
                answer: "Hayır. Sayfadaki tüm fiyatlar aylık ve KDV hariçtir.",
            },
            {
                question: "Bana hangi paketin uygun olduğunu nasıl anlarım?",
                answer: "En yakın gördüğünüz paketi seçip formu göndermeniz yeterli. Sitenizi ve hedeflerinizi inceledikten sonra size en uygun kapsamı birlikte belirleriz; gerekirse paketi ihtiyacınıza göre uyarlarız.",
            },
            {
                question: "SEO paketinde sonuçları ne zaman görürüm?",
                answer: "Teknik düzeltmelerin etkisi birkaç hafta içinde görülebilir; rekabetli kelimelerde kalıcı sıralama ise genellikle aylar sürer. Kimse belirli bir sıralamayı garanti edemez; biz ölçülebilir hedefler koyar ve ilerlemeyi her ay raporlarız.",
            },
            {
                question: "Paketlerin dışında özel teklif alabilir miyim?",
                answer: "Evet. Birden fazla marka, çok dilli siteler, e-ticaret veya sektöre özel ihtiyaçlar için kapsamı ve fiyatı size özel olarak hazırlıyoruz.",
            },
        ],
    },
    en: {
        home: "Home",
        crumb: "Service Packages",
        eyebrow: "Transparent pricing",
        h1Lead: "Digital Marketing and SEO",
        h1Highlight: "Service Packages",
        intro:
            "Pick the package that fits your business size and goals. When you choose one, your details reach us through a pre-filled form and our team contacts you directly to confirm what you need.",
        jump: "Package type",
        popular: "Most popular",
        choose: "Choose this package",
        priceNote: "All prices are monthly and exclude VAT.",
        disclaimer:
            "Package contents and prices are for information. The final scope and price are confirmed in a written proposal after a needs analysis.",
        customTitle: "Need a custom scope?",
        customText: "For multiple brands, multilingual sites or a different mix of services, we'll prepare a proposal around your needs.",
        customCta: "Request a custom quote",
        stepsTitle: "What happens after you choose a package?",
        steps: [
            { title: "Choose a package", text: "The package details are added to the contact form automatically." },
            { title: "Leave your details", text: "Add your name, contact details and website, then send the form." },
            { title: "We'll call you", text: "Our team contacts you directly, reviews your site and sends a written proposal." },
        ],
        faqTitle: "Service Packages: Frequently Asked Questions",
        faq: [
            {
                question: "Is ad spend included in the package price?",
                answer: "No. Package prices are agency service fees. Ad spend on Google, Meta or other platforms is set separately and paid directly to the ad platform.",
            },
            {
                question: "Do prices include VAT?",
                answer: "No. All prices on this page are monthly and exclude VAT.",
            },
            {
                question: "How do I know which package is right for me?",
                answer: "Pick the closest package and send the form. After reviewing your site and goals, we'll agree on the right scope together and adapt the package if needed.",
            },
            {
                question: "When will I see results from an SEO package?",
                answer: "Technical fixes can show an effect within weeks; lasting rankings for competitive keywords usually take months. Nobody can guarantee a specific ranking. We set measurable goals and report progress every month.",
            },
            {
                question: "Can I get a quote outside these packages?",
                answer: "Yes. For multiple brands, multilingual sites, e-commerce or industry-specific needs, we prepare a custom scope and price.",
            },
        ],
    },
} as const;

function offerCatalogSchema(locale: Locale) {
    return {
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        name: STRINGS[locale].crumb,
        url: `${SITE_URL}${PACKAGES_PATHS[locale]}`,
        itemListElement: PACKAGE_GROUPS.map((group) => ({
            "@type": "OfferCatalog",
            name: group.title[locale],
            itemListElement: PACKAGES.filter((p) => p.group === group.id).map((p) => ({
                "@type": "Offer",
                name: `${p.name[locale]} - ${group.title[locale]}`,
                description: p.audience[locale],
                priceCurrency: "TRY",
                price: p.price,
                priceSpecification: {
                    "@type": "UnitPriceSpecification",
                    price: p.price,
                    priceCurrency: "TRY",
                    unitCode: "MON",
                    valueAddedTaxIncluded: false,
                },
                itemOffered: {
                    "@type": "Service",
                    name: `${p.name[locale]} - ${group.title[locale]}`,
                    provider: { "@type": "Organization", name: "Auryn Dijital", url: SITE_URL },
                },
            })),
        })),
    };
}

export function ServicePackagesPage({ locale }: { locale: Locale }) {
    const t = STRINGS[locale];
    const path = PACKAGES_PATHS[locale];
    const contact = CONTACT_PATHS[locale];

    return (
        <div className="bg-black min-h-screen text-white">
            <JsonLd data={breadcrumbSchema([
                { name: t.home, path: locale === "tr" ? "/" : "/en" },
                { name: t.crumb, path },
            ])} />
            <JsonLd data={offerCatalogSchema(locale)} />
            <JsonLd data={faqSchema([...t.faq])} />
            <Header locale={locale} />

            <main className="isolate">
                {/* Hero */}
                <section className="relative pt-32 pb-12">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
                        <div className="absolute -top-40 -right-40 w-[40rem] h-[40rem] bg-auryn-magenta/20 rounded-full blur-[100px] opacity-40" />
                        <div className="absolute top-40 -left-20 w-[30rem] h-[30rem] bg-auryn-purple/20 rounded-full blur-[100px] opacity-40" />
                    </div>
                    <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
                        <p className="text-sm font-semibold text-auryn-magenta">{t.eyebrow}</p>
                        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl font-heading">
                            {t.h1Lead}{" "}
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-auryn-magenta to-auryn-purple">
                                {t.h1Highlight}
                            </span>
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">{t.intro}</p>

                        <nav aria-label={t.jump} className="mt-10 flex flex-wrap justify-center gap-3">
                            {PACKAGE_GROUPS.map((group) => {
                                const Icon = GROUP_ICONS[group.id];
                                return (
                                    <a
                                        key={group.id}
                                        href={`#${group.id}`}
                                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-auryn-magenta/60 hover:bg-auryn-magenta/10"
                                    >
                                        <Icon className="text-auryn-magenta" style={{ width: 16, height: 16 }} aria-hidden="true" />
                                        {group.title[locale]}
                                    </a>
                                );
                            })}
                        </nav>
                    </div>
                </section>

                {/* Package groups */}
                {PACKAGE_GROUPS.map((group) => {
                    const Icon = GROUP_ICONS[group.id];
                    const items = PACKAGES.filter((p) => p.group === group.id);
                    return (
                        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-28 py-16">
                            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                                <div className="mx-auto max-w-3xl text-center">
                                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-auryn-magenta/10">
                                        <Icon className="text-auryn-magenta" style={{ width: 24, height: 24 }} aria-hidden="true" />
                                    </div>
                                    <h2 id={`${group.id}-title`} className="text-3xl font-bold tracking-tight sm:text-4xl">{group.title[locale]}</h2>
                                    <p className="mt-4 text-lg text-gray-400">{group.intro[locale]}</p>
                                </div>

                                <div className="mt-12 grid gap-8 lg:grid-cols-3">
                                    {items.map((pkg) => (
                                        <div
                                            key={pkg.id}
                                            className={
                                                pkg.featured
                                                    ? "relative flex flex-col rounded-3xl bg-gradient-to-b from-auryn-magenta/15 to-gray-950 p-8 ring-2 ring-auryn-magenta/70 shadow-xl shadow-auryn-magenta/10"
                                                    : "relative flex flex-col rounded-3xl bg-white/[0.03] p-8 ring-1 ring-white/10"
                                            }
                                        >
                                            {pkg.featured && (
                                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-auryn-magenta to-auryn-purple px-4 py-1 text-xs font-semibold text-white">
                                                    {t.popular}
                                                </span>
                                            )}
                                            <h3 className="text-xl font-bold text-white">{pkg.name[locale]}</h3>
                                            <p className="mt-1 text-sm text-gray-400">{pkg.audience[locale]}</p>
                                            <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                                                <span className="text-4xl font-bold tracking-tight text-white">{formatPrice(pkg.price, locale)}</span>
                                                <span className="text-sm font-semibold text-gray-400">{PRICE_SUFFIX[locale]}</span>
                                            </p>
                                            <ul className="mt-8 flex-1 space-y-3 text-sm text-gray-300">
                                                {pkg.features[locale].map((feature) => (
                                                    <li key={feature} className="flex gap-3">
                                                        <Check className="mt-0.5 flex-none text-auryn-magenta" style={{ width: 18, height: 18 }} aria-hidden="true" />
                                                        <span>{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                            <Link
                                                href={`${contact}?paket=${pkg.id}#form`}
                                                className={
                                                    pkg.featured
                                                        ? "mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-auryn-magenta to-auryn-purple px-6 text-base font-semibold text-white transition-transform hover:scale-[1.02]"
                                                        : "mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 px-6 text-base font-semibold text-white transition-colors hover:border-auryn-magenta hover:bg-auryn-magenta"
                                                }
                                            >
                                                {t.choose}
                                                <ArrowRight style={{ width: 18, height: 18 }} aria-hidden="true" />
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                                <p className="mt-6 text-center text-sm text-gray-500">
                                    {t.priceNote} {group.note[locale]}
                                </p>
                            </div>
                        </section>
                    );
                })}

                {/* Steps */}
                <section className="py-16">
                    <div className="mx-auto max-w-5xl px-6 lg:px-8">
                        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">{t.stepsTitle}</h2>
                        <ol className="mt-10 grid gap-6 md:grid-cols-3">
                            {t.steps.map((step, i) => (
                                <li key={step.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-auryn-magenta to-auryn-purple text-sm font-bold">
                                        {i + 1}
                                    </span>
                                    <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
                                    <p className="mt-2 text-sm text-gray-400">{step.text}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-16">
                    <div className="mx-auto max-w-4xl px-6 lg:px-8">
                        <h2 className="mb-10 text-center text-3xl font-bold tracking-tight sm:text-4xl">{t.faqTitle}</h2>
                        <div className="space-y-4">
                            {t.faq.map((item) => (
                                <details key={item.question} className="group overflow-hidden rounded-xl border border-gray-700 bg-gray-800/50">
                                    <summary className="flex cursor-pointer items-center justify-between p-6 font-semibold text-white transition-colors hover:bg-gray-800/70">
                                        <span>{item.question}</span>
                                        <ChevronDown className="ml-4 flex-shrink-0 transition-transform group-open:rotate-180" style={{ width: 20, height: 20 }} aria-hidden="true" />
                                    </summary>
                                    <div className="px-6 pb-6 text-gray-300">{item.answer}</div>
                                </details>
                            ))}
                        </div>
                        <p className="mt-8 text-center text-sm text-gray-500">{t.disclaimer}</p>
                    </div>
                </section>

                {/* Custom CTA */}
                <section className="py-20 bg-gradient-to-r from-auryn-magenta to-auryn-purple">
                    <div className="mx-auto max-w-4xl px-6 text-center">
                        <h2 className="text-3xl font-bold sm:text-4xl">{t.customTitle}</h2>
                        <p className="mt-4 text-xl text-white/90">{t.customText}</p>
                        <Link
                            href={`${contact}#form`}
                            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-8 text-base font-semibold text-auryn-magenta transition-colors hover:bg-gray-100"
                        >
                            {t.customCta}
                            <ArrowRight style={{ width: 18, height: 18 }} aria-hidden="true" />
                        </Link>
                    </div>
                </section>
            </main>

            <Footer locale={locale} />
        </div>
    );
}
