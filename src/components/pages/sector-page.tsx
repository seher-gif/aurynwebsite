import Link from "next/link";
import { ArrowRight, CheckCircle, ChevronDown, Globe, Search, FileText, MapPin, Megaphone, BarChart2, ShieldCheck, type LucideIcon } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/seo/schema";
import type { Locale } from "@/lib/i18n/routes";

/** Sektör sayfaları (sağlık turizmi, otel & turizm ...) için ortak şablon. */

const DEFAULT_ICONS: LucideIcon[] = [Globe, Search, MapPin, Megaphone, FileText, BarChart2];

export interface SectorContent {
    breadcrumbHome: string;
    breadcrumbServices: string;
    breadcrumbName: string;
    servicesPath: string;
    serviceDescription: string;
    serviceType: string;
    h1Lead: string;
    h1Highlight: string;
    intro: string;
    primaryCta: string;
    primaryHref: string;
    secondaryCta: string;
    secondaryHref: string;
    whyTitle: string;
    why: { title: string; description: string }[];
    servicesTitle: string;
    servicesIntro: string;
    services: { title: string; features: string[] }[];
    processTitle: string;
    process: { title: string; description: string }[];
    complianceTitle: string;
    complianceIntro: string;
    compliance: string[];
    complianceNote: string;
    readTitle: string;
    read: { label: string; href: string }[];
    faqTitle: string;
    faq: { question: string; answer: string }[];
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
    ctaHref: string;
    segmentsTitle?: string;
    segmentsIntro?: string;
    segments?: { title: string; description: string }[];
    subPagesTitle?: string;
    subPages?: { title: string; description: string; href: string }[];
}

export function SectorPage({
    locale,
    content: c,
    path,
    icons = DEFAULT_ICONS,
    heroGradient = "from-teal-900/20 via-black to-auryn-magenta/20",
}: {
    locale: Locale;
    content: SectorContent;
    path: string;
    icons?: LucideIcon[];
    heroGradient?: string;
}) {
    const homePath = locale === "tr" ? "/" : "/en";

    return (
        <div className="bg-black min-h-screen">
            <JsonLd data={breadcrumbSchema([
                { name: c.breadcrumbHome, path: homePath },
                { name: c.breadcrumbServices, path: c.servicesPath },
                { name: c.breadcrumbName, path },
            ])} />
            <JsonLd data={serviceSchema({
                locale,
                name: c.breadcrumbName,
                description: c.serviceDescription,
                path,
                serviceType: c.serviceType,
            })} />
            {c.faq.length > 0 && <JsonLd data={faqSchema(c.faq)} />}
            <Header locale={locale} />

            <main>
                {/* Hero */}
                <section className="relative pt-32 pb-20">
                    <div className={`absolute inset-0 bg-gradient-to-br ${heroGradient}`}></div>
                    <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                            {c.h1Lead}
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-auryn-magenta to-auryn-purple">
                                {c.h1Highlight}
                            </span>
                        </h1>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">{c.intro}</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" className="bg-gradient-to-r from-auryn-magenta to-auryn-purple text-white" asChild>
                                <Link href={c.primaryHref}>
                                    {c.primaryCta}
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white/10" asChild>
                                <Link href={c.secondaryHref}>{c.secondaryCta}</Link>
                            </Button>
                        </div>
                    </div>
                </section>

                {/* Segments (optional) */}
                {c.segments && c.segments.length > 0 && (
                    <section className="py-20 bg-black">
                        <div className="max-w-7xl mx-auto px-6 lg:px-8">
                            <div className="text-center mb-14">
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{c.segmentsTitle}</h2>
                                {c.segmentsIntro && <p className="text-lg text-gray-400 max-w-3xl mx-auto">{c.segmentsIntro}</p>}
                            </div>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {c.segments.map((item) => (
                                    <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                                        <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                        <p className="text-sm text-gray-400">{item.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Alt sayfalar (optional) */}
                {c.subPages && (
                    <section className="py-20 bg-black">
                        <div className="max-w-7xl mx-auto px-6 lg:px-8">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 text-center">{c.subPagesTitle}</h2>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {c.subPages.map((item) => (
                                    <Link key={item.href} href={item.href} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-auryn-magenta/60 transition-colors">
                                        <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                                        <p className="text-sm text-gray-400">{item.description}</p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                {/* Why different */}
                <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{c.whyTitle}</h2>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            {c.why.map((item) => (
                                <div key={item.title} className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700 hover:border-auryn-magenta/50 transition-all">
                                    <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                                    <p className="text-gray-300">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Services */}
                <section className="py-20 bg-black">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{c.servicesTitle}</h2>
                            <p className="text-lg text-gray-400 max-w-3xl mx-auto">{c.servicesIntro}</p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {c.services.map((service, idx) => {
                                const Icon = icons[idx % icons.length];
                                return (
                                    <div key={service.title} className="bg-gray-800/50 p-8 rounded-2xl border border-gray-700 hover:border-auryn-magenta/50 transition-all">
                                        <Icon className="h-10 w-10 text-auryn-magenta mb-4" aria-hidden="true" />
                                        <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                                        <ul className="space-y-3">
                                            {service.features.map((feature) => (
                                                <li key={feature} className="flex items-start text-gray-300">
                                                    <CheckCircle className="h-5 w-5 text-auryn-magenta mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
                                                    <span className="text-sm">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Process */}
                <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
                    <div className="max-w-5xl mx-auto px-6 lg:px-8">
                        <div className="text-center mb-14">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{c.processTitle}</h2>
                        </div>
                        <ol className="space-y-5">
                            {c.process.map((step) => (
                                <li key={step.title} className="bg-gray-800/50 rounded-2xl border border-gray-700 p-6">
                                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                                    <p className="text-gray-300">{step.description}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Compliance */}
                <section className="py-20 bg-black">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8">
                        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-gray-900 to-black p-8 md:p-12">
                            <div className="flex items-center gap-3 mb-4">
                                <ShieldCheck className="h-8 w-8 text-auryn-magenta" aria-hidden="true" />
                                <h2 className="text-2xl md:text-3xl font-bold text-white">{c.complianceTitle}</h2>
                            </div>
                            <p className="text-gray-300 mb-6">{c.complianceIntro}</p>
                            <ul className="space-y-3 mb-6">
                                {c.compliance.map((item) => (
                                    <li key={item} className="flex items-start text-gray-300">
                                        <CheckCircle className="h-5 w-5 text-auryn-magenta mr-3 mt-0.5 flex-shrink-0" aria-hidden="true" />
                                        <span className="text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-sm text-gray-500">{c.complianceNote}</p>
                        </div>
                    </div>
                </section>

                {/* Related guides */}
                <section className="py-16 bg-black">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">{c.readTitle}</h2>
                        <ul className="space-y-3">
                            {c.read.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className="inline-flex items-center text-gray-300 hover:text-auryn-magenta transition-colors">
                                        <ArrowRight className="h-4 w-4 mr-2 text-auryn-magenta" aria-hidden="true" />
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* FAQ */}
                <section className="py-20 bg-gradient-to-b from-black to-gray-900">
                    <div className="max-w-4xl mx-auto px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{c.faqTitle}</h2>
                        </div>
                        <div className="space-y-4">
                            {c.faq.map((item) => (
                                <details key={item.question} className="group bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
                                    <summary className="flex items-center justify-between p-6 cursor-pointer text-white font-semibold hover:bg-gray-800/70 transition-colors">
                                        <span>{item.question}</span>
                                        <ChevronDown className="h-5 w-5 flex-shrink-0 ml-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                                    </summary>
                                    <div className="px-6 pb-6 text-gray-300">{item.answer}</div>
                                </details>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="py-20 bg-gradient-to-r from-auryn-magenta to-auryn-purple">
                    <div className="max-w-4xl mx-auto px-6 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{c.ctaTitle}</h2>
                        <p className="text-xl text-white/90 mb-8">{c.ctaText}</p>
                        <Button size="lg" className="bg-white text-auryn-magenta hover:bg-gray-100" asChild>
                            <Link href={c.ctaHref}>
                                {c.ctaButton}
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </section>
            </main>

            <Footer locale={locale} />
        </div>
    );
}
