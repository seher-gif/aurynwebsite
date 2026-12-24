import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { FaqItem } from "@/lib/seo/schema";

/** /seo-analizi sayfasında aracın altında duran açıklama. Kontroller src/app/api/seo/analyze ile aynı olmalı. */

const CHECKS: [title: string, text: string, href?: string][] = [
    ["Google PageSpeed skorları", "Sayfanızın mobil sürümü için performans, erişilebilirlik, en iyi uygulamalar ve SEO skorları.", "/blog/site-hizi-optimizasyonu-pratik-rehber"],
    ["Title etiketi", "Başlık var mı, 30-60 karakter aralığında mı? Çok uzun başlıklar arama sonucunda kesilebilir.", "/blog/title-ve-meta-description-nasil-yazilir"],
    ["Meta description", "Açıklama var mı, 120-160 karakter aralığında mı?", "/blog/title-ve-meta-description-nasil-yazilir"],
    ["H1 başlığı", "Sayfanın konusunu anlatan tek bir ana başlık olup olmadığı."],
    ["Görsel alt metinleri", "Alt metni eksik görsellerin sayısı."],
    ["Linkler, mobil uyum ve HTTPS", "Sayfadaki link sayısı, mobil görünüm etiketi ve güvenli bağlantı kontrolü."],
];

const STEPS: [title: string, text: string][] = [
    ["Adresinizi girin", "Ana sayfanızı ya da kontrol etmek istediğiniz herhangi bir sayfanın adresini yazın."],
    ["Sonucu bekleyin", "Analiz genellikle 15-20 saniye sürer. Genel puanı, skorları ve bulguları aynı ekranda görürsünüz."],
    ["Önce kırmızıları düzeltin", "Eksik title, H1 ya da HTTPS gibi hatalardan başlayın, sonra uyarılara geçin."],
];

export const SEO_ANALYSIS_FAQ: FaqItem[] = [
    { question: "SEO analizi gerçekten ücretsiz mi?", answer: "Evet. Puanınızı ve bulguları görmek için ödeme yapmanız ya da üye olmanız gerekmez. Detaylı raporu isterseniz e-posta adresinize gönderebiliriz." },
    { question: "SEO puanı nasıl hesaplanır?", answer: "Genel puan; Google PageSpeed'in performans, erişilebilirlik, en iyi uygulamalar ve SEO skorlarının ortalamasıdır. PageSpeed verisi alınamazsa puan, sayfadaki temel kontrollerin kaçının başarılı olduğuna göre hesaplanır." },
    { question: "Puanım yüksek, neden Google'da üst sıralarda değilim?", answer: "Bu araç tek bir sayfanın teknik ve temel SEO durumunu ölçer. Sıralamayı içeriğin aramaya ne kadar iyi cevap verdiği, rakipler ve siteye gelen linkler de etkiler; bunlar otomatik bir testle ölçülemez." },
    { question: "Araç tüm siteyi mi tarar?", answer: "Hayır, girdiğiniz adresteki sayfayı inceler. Önemli hizmet, kategori ve ürün sayfalarınızı ayrı ayrı test edebilirsiniz." },
    { question: "SEO analizini ne sıklıkla yapmalıyım?", answer: "Tasarım, tema ya da içerik değişikliğinden sonra ve düzenli olarak ayda bir kontrol etmek çoğu site için yeterlidir." },
];

export function SeoAnalysisGuide() {
    return (
        <div className="bg-black px-6 py-16 lg:px-8">
            <div className="mx-auto max-w-4xl space-y-16">
                <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">SEO analizi nedir?</h2>
                    <p className="text-gray-300">
                        SEO analizi, bir sayfanın Google&apos;da bulunmasını zorlaştıran teknik ve içerik sorunlarını ortaya çıkaran kontroldür.
                        Bu ücretsiz araç, girdiğiniz sayfanın hızını ve temel SEO öğelerini inceler, neyi düzeltmeniz gerektiğini listeler.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Ücretsiz SEO analizinde neler kontrol edilir?</h2>
                    <div className="grid sm:grid-cols-2 gap-5">
                        {CHECKS.map(([title, text, href]) => (
                            <div key={title} className="rounded-2xl border border-gray-700 bg-gray-800/50 p-6">
                                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                                <p className="text-sm text-gray-300">{text}</p>
                                {href && (
                                    <Link href={href} className="mt-3 inline-block text-sm text-auryn-magenta hover:underline">
                                        {title} rehberi
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Site SEO testi nasıl yapılır?</h2>
                    <ol className="space-y-4">
                        {STEPS.map(([title, text], i) => (
                            <li key={title} className="rounded-2xl border border-gray-700 bg-gray-800/50 p-6">
                                <h3 className="text-lg font-bold text-white mb-1">{i + 1}. {title}</h3>
                                <p className="text-gray-300">{text}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Sıkça Sorulan Sorular</h2>
                    <div className="space-y-4">
                        {SEO_ANALYSIS_FAQ.map((faq) => (
                            <details key={faq.question} className="group bg-gray-800/50 rounded-xl border border-gray-700 overflow-hidden">
                                <summary className="flex items-center justify-between p-6 cursor-pointer text-white font-semibold">
                                    <span>{faq.question}</span>
                                    <ChevronDown className="h-5 w-5 flex-shrink-0 ml-4 transition-transform group-open:rotate-180" aria-hidden="true" />
                                </summary>
                                <div className="px-6 pb-6 text-gray-300">{faq.answer}</div>
                            </details>
                        ))}
                    </div>
                </section>

                <section className="rounded-2xl border border-auryn-magenta/40 bg-auryn-magenta/10 p-8">
                    <h2 className="text-2xl font-bold text-white mb-3">Sorunları sizin için düzeltelim mi?</h2>
                    <p className="text-gray-200 mb-6">
                        Otomatik test başlangıç noktasıdır. Tüm siteyi kapsayan denetim, anahtar kelime planı ve uygulama için SEO ajansı olarak birlikte çalışabiliriz.
                    </p>
                    <Button size="lg" className="bg-gradient-to-r from-auryn-magenta to-auryn-purple text-white" asChild>
                        <Link href="/hizmetler/seo-optimizasyonu">
                            SEO hizmetimizi inceleyin
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </Button>
                </section>
            </div>
        </div>
    );
}
