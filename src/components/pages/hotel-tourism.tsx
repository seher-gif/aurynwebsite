import { BarChart2, Hotel, MapPin, Megaphone, Plane, Search } from "lucide-react";
import { SectorPage, type SectorContent } from "@/components/pages/sector-page";
import type { Locale } from "@/lib/i18n/routes";
import { platformLinks } from "@/lib/sector-nav";

export const HOTEL_TOURISM_PATHS = {
    tr: "/hizmetler/otel-turizm-dijital-pazarlama",
    en: "/en/services/hotel-travel-marketing",
} as const;

const ICONS = [Search, MapPin, Hotel, Megaphone, Plane, BarChart2];

const CONTENT: Record<Locale, SectorContent> = {
    tr: {
        breadcrumbHome: "Anasayfa",
        breadcrumbServices: "Hizmetler",
        breadcrumbName: "Otel, Turizm ve Seyahat Acenteleri Dijital Pazarlama",
        subPagesTitle: "Otel ve Turizm Reklam Platformları",
        subPages: platformLinks("otel").map((p) => ({ title: p.title, description: p.summary, href: p.href })),
        servicesPath: "/hizmetler",
        serviceDescription:
            "Oteller, resortlar, butik oteller, tur operatörleri ve seyahat acenteleri için SEO, Google Otel Reklamları, Google Ads, Meta reklamları ve rezervasyon ölçümleme hizmeti.",
        serviceType: "Hotel and travel agency SEO and digital marketing",
        h1Lead: "Otel, Turizm ve Seyahat Acenteleri için",
        h1Highlight: "SEO ve Dijital Pazarlama",
        intro:
            "Otelinizin ve acentenizin Google'da, haritalarda ve sosyal medyada bulunmasını; ziyaretçinin OTA'ya gitmeden doğrudan sizden rezervasyon yapmasını hedefliyoruz. SEO, Google Otel Reklamları, Google Ads, Meta reklamları ve rezervasyon ölçümünü sezon takvimine göre tek bir planda topluyoruz.",
        primaryCta: "Ücretsiz SEO Analizi",
        primaryHref: "/seo-analizi",
        secondaryCta: "Teklif Alın",
        secondaryHref: "/iletisim",
        segmentsTitle: "Kimlerle Çalışıyoruz?",
        segmentsIntro: "Konaklama ve seyahat sektöründe farklı iş modelleri için farklı kurgular kuruyoruz.",
        segments: [
            {
                title: "Oteller ve resortlar",
                description: "Şehir otelleri, sahil resortları ve termal oteller için doğrudan rezervasyon ve doluluk odaklı çalışma.",
            },
            {
                title: "Butik otel, villa ve apart",
                description: "Sınırlı bütçeyle görünürlük: yerel SEO, Google Haritalar, yorumlar ve güçlü görsel anlatım.",
            },
            {
                title: "Seyahat acenteleri ve tur operatörleri",
                description: "Tur, rota ve destinasyon sayfalarıyla organik trafik; sezona göre planlanan reklam kampanyaları.",
            },
            {
                title: "DMC, transfer ve aktivite firmaları",
                description: "Yabancı misafire ulaşan çok dilli sayfalar, hızlı teklif formları ve WhatsApp dönüşüm takibi.",
            },
        ],
        whyTitle: "Turizmde Dijital Pazarlama Neden Farklı?",
        why: [
            {
                title: "OTA bağımlılığı ve komisyon maliyeti",
                description:
                    "Rezervasyonların büyük kısmı online seyahat acentelerinden (OTA) geldiğinde her satıştan komisyon ödenir ve misafir verisi sizde kalmaz. Kendi sitenizden gelen doğrudan rezervasyon payını artırmak, kârlılığı ve tekrar gelen misafir ilişkisini doğrudan etkiler.",
            },
            {
                title: "Sezon ve erken rezervasyon döngüsü",
                description:
                    "Talep sezona, tatil dönemlerine ve hedef ülkenin rezervasyon alışkanlığına göre değişir. Kampanyaları ve içerikleri misafirin araştırmaya başladığı döneme göre aylar öncesinden planlamak gerekir.",
            },
            {
                title: "Çok dilli pazarlar ve görsel güven",
                description:
                    "Almanya, İngiltere, Rusya veya Orta Doğu'dan gelen misafir aynı oteli farklı kelimelerle arar. Her pazar için kendi dilinde sayfalar, güncel fotoğraflar ve gerçek misafir yorumları güveni ve dönüşümü belirler.",
            },
        ],
        servicesTitle: "Otel ve Seyahat Acenteleri İçin Hizmetlerimiz",
        servicesIntro:
            "Kapsamı tesis tipine, oda kapasitesine, hedef pazarlara ve satış kanallarınıza göre birlikte belirliyoruz. Başlıca çalışma alanlarımız:",
        services: [
            {
                title: "Otel SEO ve Doğrudan Rezervasyon",
                features: [
                    "Oda, konsept, restoran, spa ve toplantı salonu için ayrı arama odaklı sayfalar",
                    "\"Antalya her şey dahil otel\", \"Kapadokya butik otel\" gibi bölge ve konsept kelimeleri",
                    "Site hızı, mobil deneyim ve rezervasyon motoruna kesintisiz geçiş",
                    "Hotel / LodgingBusiness yapılandırılmış veri ve teknik SEO denetimi",
                ],
            },
            {
                title: "Google İşletme Profili ve Yorum Yönetimi",
                features: [
                    "Google Haritalar'da otel ve acente profilinin eksiksiz yapılandırılması",
                    "Olanaklar, fotoğraflar, iletişim ve çalışma bilgilerinde tutarlılık",
                    "Yorum isteme süreci ve yorumlara profesyonel yanıt planı",
                    "Şube veya birden fazla tesis için yerel SEO",
                ],
            },
            {
                title: "Google Otel Reklamları ve Metasearch",
                features: [
                    "Google Otel Merkezi (Hotel Center) ve bağlantı partneriyle fiyat akışı kurulumu",
                    "Google otel aramalarında ücretsiz rezervasyon bağlantılarında görünme",
                    "Google Otel Reklamları ve metasearch kanallarında teklif yönetimi",
                    "OTA fiyatlarıyla parite takibi",
                ],
            },
            {
                title: "Google Ads ve Meta Reklamları",
                features: [
                    "Sezon, erken rezervasyon ve son dakika kampanyaları",
                    "Ülke ve dil bazlı kampanya yapısı",
                    "Siteyi ziyaret eden ama rezervasyon yapmayanlara remarketing",
                    "Instagram ve Facebook için görsel ve video odaklı reklam kurgusu",
                ],
            },
            {
                title: "Acenteler İçin Tur ve Destinasyon İçerikleri",
                features: [
                    "Tur, rota, gezi programı ve destinasyon rehberi sayfaları",
                    "\"Kapadokya turu\", \"Karadeniz turu\", \"vizesiz yurt dışı turları\" gibi talep kelimeleri",
                    "TR / EN / DE / RU gibi dillerde içerik (kapsam projeye göre belirlenir)",
                    "SSS, fiyat dahil-hariç bilgisi ve iptal koşullarıyla güven veren sayfa yapısı",
                ],
            },
            {
                title: "Rezervasyon Ölçümü ve Raporlama",
                features: [
                    "Rezervasyon motoru ile GA4 arasında alan adları arası (cross-domain) takip",
                    "Rezervasyon, form, arama ve WhatsApp dönüşümlerinin ölçülmesi",
                    "Avrupa'dan gelen ziyaretçiler için Consent Mode v2 ve çerez yönetimi",
                    "Kanal, ülke ve kampanya bazında gelir ve ROAS raporları",
                ],
            },
        ],
        processTitle: "Nasıl Çalışıyoruz?",
        process: [
            { title: "1. Keşif ve kanal analizi", description: "Tesisinizi veya acentenizi, satış kanallarınızı (OTA, doğrudan, acente), hedef pazarlarınızı ve mevcut sitenizi inceleriz." },
            { title: "2. Pazar ve anahtar kelime araştırması", description: "Her pazarda misafirlerin ne aradığını, rakip otel ve acentelerin nerede göründüğünü ve fırsat alanlarını çıkarırız." },
            { title: "3. Teknik temel ve ölçüm kurulumu", description: "Site hızı, dil yapısı, rezervasyon motoru entegrasyonu ve dönüşüm takibi düzenlenir; neyin satış getirdiği görünür hale gelir." },
            { title: "4. Sezon planı, içerik ve kampanyalar", description: "Sezon takvimine göre içerik, Google Ads, Meta ve otel reklamları planlanır; erken rezervasyon dönemine hazırlık yapılır." },
            { title: "5. Ölçüm ve iyileştirme", description: "Doğrudan rezervasyon payını, maliyeti ve geliri düzenli raporlar; bütçeyi en iyi çalışan kanala kaydırırız." },
        ],
        complianceTitle: "Turizm Tanıtımında Dikkat Edilenler",
        complianceIntro:
            "Konaklama ve seyahat hizmetlerinin online tanıtımı ve satışı tüketici mevzuatına ve sektör kurallarına bağlıdır. Çalışmaya başlarken şu başlıkları birlikte gözden geçiririz:",
        compliance: [
            "Seyahat acentelerinin 1618 sayılı Kanun kapsamındaki işletme belgesi ve TÜRSAB üyeliği; belge bilgilerinin web sitesi ve tanıtımlarda gösterilmesi",
            "Fiyatların vergiler dahil ve açık gösterilmesi; \"dahil / hariç\" hizmetlerin net yazılması",
            "Paket tur ve mesafeli satış mevzuatı kapsamında ön bilgilendirme, iptal ve iade koşulları",
            "KVKK ve misafir verisi; Avrupa'dan gelen ziyaretçiler için izin (consent) yönetimi",
        ],
        complianceNote:
            "Bu bölüm hukuki danışmanlık değildir. Mevzuat zamanla değiştiği için güncel metinleri mevzuat.gov.tr üzerinden ve hukuk danışmanınızla doğrulamanızı öneririz.",
        readTitle: "İlgili Rehberlerimiz",
        read: [
            { label: "Google İşletme Profili ile yerel SEO optimizasyonu", href: "/blog/google-isletme-profili-yerel-seo" },
            { label: "Remarketing (yeniden pazarlama) nedir, nasıl kurulur?", href: "/blog/remarketing-yeniden-pazarlama-nedir" },
            { label: "Google Ads dönüşüm takibi: GTM ve GA4 ile kurulum", href: "/blog/google-ads-donusum-takibi-gtm-ga4-kurulum" },
            { label: "Landing page nedir? Yüksek dönüşümlü açılış sayfası", href: "/blog/landing-page-nedir-yuksek-donusumlu-acilis-sayfasi" },
            { label: "Schema markup (yapılandırılmış veri) rehberi", href: "/blog/schema-markup-yapilandirilmis-veri-rehberi" },
        ],
        faqTitle: "Otel ve Turizm Dijital Pazarlaması Hakkında Sıkça Sorulan Sorular",
        faq: [
            {
                question: "OTA'lardan zaten rezervasyon alıyoruz, neden kendi sitemize yatırım yapmalıyız?",
                answer:
                    "OTA'lar görünürlük sağlar ama her rezervasyondan komisyon alır ve misafir ilişkisini kendi platformunda tutar. Amaç OTA'ları bırakmak değil, doğrudan rezervasyon payını artırmaktır. Doğrudan gelen her rezervasyon daha kârlıdır ve misafirle tekrar iletişim kurmanızı sağlar.",
            },
            {
                question: "Google Otel Reklamları (Hotel Ads) nedir?",
                answer:
                    "Google'da veya Haritalar'da bir otel arandığında oda fiyatlarının ve rezervasyon seçeneklerinin listelendiği alandır. Otelin fiyat ve müsaitlik bilgisi Google Otel Merkezi'ne genellikle rezervasyon motoru veya kanal yöneticisi gibi bir bağlantı partneri üzerinden gönderilir. Bu alanda ücretsiz rezervasyon bağlantılarıyla ya da ücretli reklamla görünmek mümkündür.",
            },
            {
                question: "Otel ve turizm SEO'su ne kadar sürede sonuç verir?",
                answer:
                    "Süre rekabete, bölgeye ve sitenizin mevcut durumuna göre değişir. Google İşletme Profili ve teknik düzeltmelerin etkisi birkaç hafta içinde görülebilir. Rekabetli bölge ve tur kelimelerinde kalıcı sıralama ise genellikle aylar sürer; bu yüzden SEO'yu sezondan önce başlatmanızı öneririz. Kimse belirli bir sıralamayı garanti edemez.",
            },
            {
                question: "Rezervasyon motorundan gelen satışları Google Analytics'te görebilir miyiz?",
                answer:
                    "Çoğu durumda evet. Rezervasyon motorunuz GA4 veya Google Etiket Yöneticisi entegrasyonunu destekliyorsa, alan adları arası takip ve satın alma etkinliğiyle hangi kanalın rezervasyon ve gelir getirdiğini ölçebiliriz. Kurulumdan önce motorunuzun desteklediği yöntemi kontrol ederiz.",
            },
            {
                question: "Seyahat acenteleri için hangi kanallar daha iyi çalışır?",
                answer:
                    "Tur ve destinasyon aramalarını yakalamak için SEO ve Google Ads, ilham ve görsel keşif için Instagram ve Meta reklamları birlikte çalışır. Kanalların payını hedef kitlenize, tur tipinize ve bütçenize göre belirler, sonuçlara göre güncelleriz.",
            },
            {
                question: "Hangi dillerde çalışıyorsunuz?",
                answer:
                    "Türkçe ve İngilizce temel dillerimizdir. Almanca, Rusça veya Arapça gibi diller için hedef pazarlarınıza göre proje bazında planlama yapıyor, çevirileri insan kontrolüyle yayınlıyoruz.",
            },
        ],
        ctaTitle: "Doğrudan Rezervasyonlarınızı Birlikte Artıralım",
        ctaText: "Sitenizi, Google görünürlüğünüzü ve satış kanallarınızı inceleyelim; sezon öncesi bir yol haritası çıkaralım.",
        ctaButton: "Bize Ulaşın",
        ctaHref: "/iletisim",
    },
    en: {
        breadcrumbHome: "Home",
        breadcrumbServices: "Services",
        breadcrumbName: "Hotel, Tourism & Travel Agency Marketing",
        servicesPath: "/en/services",
        serviceDescription:
            "SEO, Google Hotel Ads, Google Ads, Meta campaigns and booking measurement for hotels, resorts, boutique hotels, tour operators and travel agencies.",
        serviceType: "Hotel and travel agency SEO and digital marketing",
        h1Lead: "SEO and Digital Marketing for",
        h1Highlight: "Hotels, Tourism and Travel Agencies",
        intro:
            "We help your hotel or travel agency get found on Google, Maps and social media, and help guests book directly with you instead of through an OTA. We bring SEO, Google Hotel Ads, Google Ads, Meta campaigns and booking measurement together in one plan built around your season.",
        primaryCta: "Free SEO Analysis",
        primaryHref: "/en/seo-analysis",
        secondaryCta: "Get in Touch",
        secondaryHref: "/en/contact",
        segmentsTitle: "Who We Work With",
        segmentsIntro: "Different business models in hospitality and travel need different setups.",
        segments: [
            {
                title: "Hotels and resorts",
                description: "City hotels, beach resorts and thermal hotels, focused on direct bookings and occupancy.",
            },
            {
                title: "Boutique hotels, villas and apartments",
                description: "Visibility on a limited budget: local SEO, Google Maps, reviews and strong visual storytelling.",
            },
            {
                title: "Travel agencies and tour operators",
                description: "Organic traffic from tour, itinerary and destination pages, plus ad campaigns planned around the season.",
            },
            {
                title: "DMCs, transfer and activity companies",
                description: "Multilingual pages that reach international guests, quick quote forms and WhatsApp conversion tracking.",
            },
        ],
        whyTitle: "Why Is Digital Marketing Different in Tourism?",
        why: [
            {
                title: "OTA dependence and commission costs",
                description:
                    "When most bookings come through online travel agencies (OTAs), you pay commission on every sale and the guest relationship stays with the platform. Growing your share of direct bookings on your own site has a direct effect on profitability and repeat guests.",
            },
            {
                title: "Seasonality and the early-booking cycle",
                description:
                    "Demand shifts with seasons, holidays and each market's booking habits. Campaigns and content need to be planned months ahead, around the time guests start researching.",
            },
            {
                title: "Multilingual markets and visual trust",
                description:
                    "Guests from Germany, the UK, Russia or the Middle East search for the same hotel with different words. Pages in each market's language, up-to-date photos and real guest reviews drive trust and conversion.",
            },
        ],
        servicesTitle: "Our Services for Hotels and Travel Agencies",
        servicesIntro:
            "We define scope together based on property type, room capacity, target markets and your sales channels. Our main areas of work:",
        services: [
            {
                title: "Hotel SEO and Direct Bookings",
                features: [
                    "Search-focused pages for rooms, concepts, restaurants, spa and meeting rooms",
                    "Destination and concept keywords such as \"all-inclusive hotel Antalya\" or \"boutique hotel Cappadocia\"",
                    "Site speed, mobile experience and a smooth handoff to the booking engine",
                    "Hotel / LodgingBusiness structured data and technical SEO audits",
                ],
            },
            {
                title: "Google Business Profile and Reviews",
                features: [
                    "A complete hotel or agency profile on Google Maps",
                    "Consistent amenities, photos, contact details and opening information",
                    "A review request process and a plan for professional replies",
                    "Local SEO for multiple branches or properties",
                ],
            },
            {
                title: "Google Hotel Ads and Metasearch",
                features: [
                    "Price feed setup via Google Hotel Center and your connectivity partner",
                    "Appearing in free booking links on Google hotel search",
                    "Bid management in Google Hotel Ads and metasearch channels",
                    "Rate parity monitoring against OTAs",
                ],
            },
            {
                title: "Google Ads and Meta Campaigns",
                features: [
                    "Seasonal, early-booking and last-minute campaigns",
                    "Country- and language-based campaign structure",
                    "Remarketing to visitors who didn't book",
                    "Visual and video-led ads for Instagram and Facebook",
                ],
            },
            {
                title: "Tour and Destination Content for Agencies",
                features: [
                    "Tour, itinerary, programme and destination guide pages",
                    "Demand keywords such as \"Cappadocia tour\" or \"Turkey tour packages\"",
                    "Content in languages such as EN / DE / RU / TR (scope set per project)",
                    "Trust-building pages with FAQs, inclusions and exclusions, and cancellation terms",
                ],
            },
            {
                title: "Booking Measurement and Reporting",
                features: [
                    "Cross-domain tracking between your booking engine and GA4",
                    "Measuring bookings, forms, calls and WhatsApp conversions",
                    "Consent Mode v2 and cookie management for visitors from Europe",
                    "Revenue and ROAS reports by channel, country and campaign",
                ],
            },
        ],
        processTitle: "How We Work",
        process: [
            { title: "1. Discovery and channel review", description: "We review your property or agency, your sales channels (OTA, direct, agencies), target markets and current site." },
            { title: "2. Market and keyword research", description: "We map what guests search for in each market, where competing hotels and agencies appear, and where the opportunities are." },
            { title: "3. Technical base and measurement", description: "Site speed, language structure, booking engine integration and conversion tracking are put in order, so you can see what drives bookings." },
            { title: "4. Season plan, content and campaigns", description: "Content, Google Ads, Meta and hotel ads are planned around your season calendar, ready for the early-booking period." },
            { title: "5. Measurement and improvement", description: "We report on direct booking share, cost and revenue regularly and shift budget to the channels that work best." },
        ],
        complianceTitle: "What We Check When Promoting Tourism",
        complianceIntro:
            "Promoting and selling accommodation and travel online is subject to consumer law and industry rules. At the start of an engagement we review these topics together:",
        compliance: [
            "For agencies in Turkey: the operating licence and TÜRSAB membership under Law No. 1618, and showing licence details on the website and in promotions",
            "Showing prices clearly with taxes included, and stating what is and isn't included",
            "Pre-contract information, cancellation and refund terms under package travel and distance selling rules",
            "Guest data under Turkey's KVKK data protection law, and consent management for visitors from Europe",
        ],
        complianceNote:
            "This section is not legal advice. Because regulation changes, we recommend verifying current texts on mevzuat.gov.tr and with your legal counsel.",
        readTitle: "Related Guides",
        read: [
            { label: "Local SEO with Google Business Profile", href: "/en/blog/local-seo-google-business-profile" },
            { label: "What is remarketing and how do you set it up?", href: "/en/blog/what-is-remarketing" },
            { label: "Google Ads conversion tracking with GTM and GA4", href: "/en/blog/google-ads-conversion-tracking-gtm-ga4" },
            { label: "What is a landing page? Building one that converts", href: "/en/blog/what-is-a-landing-page-high-converting" },
            { label: "Schema markup (structured data) guide", href: "/en/blog/schema-markup-structured-data-guide" },
        ],
        faqTitle: "Hotel and Tourism Digital Marketing: Frequently Asked Questions",
        faq: [
            {
                question: "We already get bookings from OTAs. Why invest in our own website?",
                answer:
                    "OTAs bring visibility, but they take commission on every booking and keep the guest relationship on their platform. The goal isn't to drop OTAs but to grow your direct booking share. Every direct booking is more profitable and lets you stay in touch with the guest.",
            },
            {
                question: "What are Google Hotel Ads?",
                answer:
                    "They're the area where room prices and booking options are listed when someone searches for a hotel on Google or Maps. A hotel's price and availability are usually sent to Google Hotel Center through a connectivity partner such as a booking engine or channel manager. You can appear there through free booking links or paid ads.",
            },
            {
                question: "How long does hotel and tourism SEO take to work?",
                answer:
                    "It depends on competition, location and your site's current state. Google Business Profile and technical fixes can show an effect within weeks. Lasting rankings for competitive destination and tour keywords usually take months, so we recommend starting SEO well before the season. Nobody can guarantee a specific ranking.",
            },
            {
                question: "Can we see bookings from our booking engine in Google Analytics?",
                answer:
                    "In most cases, yes. If your booking engine supports GA4 or Google Tag Manager, we can use cross-domain tracking and the purchase event to measure which channels drive bookings and revenue. We check which method your engine supports before setup.",
            },
            {
                question: "Which channels work best for travel agencies?",
                answer:
                    "SEO and Google Ads capture tour and destination searches, while Instagram and Meta ads drive inspiration and visual discovery. We set each channel's share based on your audience, tour types and budget, and adjust it based on results.",
            },
            {
                question: "Which languages do you work in?",
                answer:
                    "Turkish and English are our core languages. For languages such as German, Russian or Arabic we plan per project around your target markets and publish translations after human review.",
            },
        ],
        ctaTitle: "Let's Grow Your Direct Bookings Together",
        ctaText: "We'll review your site, your Google visibility and your sales channels, and build a roadmap before the season.",
        ctaButton: "Contact Us",
        ctaHref: "/en/contact",
    },
};

export function HotelTourismPage({ locale }: { locale: Locale }) {
    return (
        <SectorPage
            locale={locale}
            content={CONTENT[locale]}
            path={HOTEL_TOURISM_PATHS[locale]}
            icons={ICONS}
            heroGradient="from-sky-900/25 via-black to-auryn-purple/20"
        />
    );
}
