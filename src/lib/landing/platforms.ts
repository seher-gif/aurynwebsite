import type { LandingContent } from "@/lib/landing/types";

/** Platform bilgileri Aralık 2026 itibarıyla. Platformlar sık değiştiği için güncellerken kaynakları kontrol edin. */

const PERF: [string, string] = ["Performans pazarlama paketleri", "/hizmet-paketleri"];
const TRACK: [string, string] = ["Dönüşüm takibi: GTM ve GA4 ile kurulum", "/blog/google-ads-donusum-takibi-gtm-ga4-kurulum"];

export const PLATFORM_HUB_CONTENT: LandingContent = {
    slug: "",
    metaTitle: "Reklam Platformları: Programatik, Yandex, Taboola ve Fazlası",
    metaDesc: "Google ve Meta dışında DV360, programatik, Yandex, Taboola, RichAds, Koddi ve Google Hotel Ads yönetimi. Hangi platform hangi hedef için uygun?",
    h1: "Reklam Platformları: Google ve Meta'nın Ötesi",
    intro: "Her marka aynı iki kanala sıkışmak zorunda değil. Hedefinize, pazarınıza ve bütçenize göre doğru platformu seçiyor, küçük testle doğrulayıp büyütüyoruz.",
    quick: {
        q: "Hangi reklam platformunu seçmeliyim?",
        a: "Arayan müşteri için Google veya Yandex aramaları; keşfedilmek için Meta ve TikTok; yayıncı sitelerinde içerikle ulaşmak için Taboola; geniş erişim ve kontrollü envanter için programatik (DV360); oteller için Google Hotel Ads ve metasearch uygundur. Küçük bütçeyi çok sayıda kanala bölmemek gerekir.",
    },
    sections: [],
    table: {
        h2: "Platform karşılaştırması",
        head: ["Platform", "Güçlü olduğu yer", "Dikkat edilmesi gereken"],
        rows: [
            ["Google Hotel Ads", "Otel fiyatı arayan, rezervasyona yakın kişi", "Doğrudan fiyat akışı gerekir"],
            ["Koddi", "Büyük otel grupları ve commerce media", "Kurumsal ölçek; erişim anlaşmaya bağlı"],
            ["Yandex", "Rusça konuşan pazarlar", "Hesap doğrulaması ve ödeme yöntemi kontrolü"],
            ["DV360 / Programatik", "Video, CTV ve geniş erişim", "Yeterli bütçe ve marka güvenliği ayarı"],
            ["Taboola", "Okurken keşif, içerikle ikna", "Güçlü başlık, görsel ve açılış sayfası"],
            ["RichAds", "Düşük tıklama maliyetiyle hızlı test", "Trafik kalitesi ve marka algısı"],
        ],
    },
    faq: [
        ["Hepsine birden reklam vermeli miyim?", "Hayır. Bir ya da iki ana kanalla başlayıp sonuç kanıtlandıkça eklemek bütçeyi korur."],
        ["Google ve Meta yetmez mi?", "Çoğu işletme için başlangıçta yeterlidir. Maliyet yükseldiğinde, kitle doyduğunda ya da yeni ülkeye açılırken diğer platformlar değer katar."],
        ["Sonuçları nasıl karşılaştırıyorsunuz?", "Tüm kanalları aynı dönüşüm tanımı ve UTM yapısıyla ölçer, platformun kendi raporunu analitik verisiyle birlikte okuruz."],
    ],
    related: [["ChatGPT reklamları", "/hizmetler/chatgpt-reklamlari"], ["TikTok reklamları", "/hizmetler/tiktok-reklamlari"], ["Google Ads yönetimi", "/hizmetler/google-ads-yonetimi"], PERF],
};

export const PLATFORM_CONTENT: LandingContent[] = [
    {
        slug: "google-hotel-ads",
        metaTitle: "Google Hotel Ads (Google Otel Reklamları) Yönetimi",
        metaDesc: "Google Hotel Ads nasıl çalışır? Fiyat akışı, Hotel Center, 2026'daki kampanya değişiklikleri ve oteller için doğrudan rezervasyon odaklı yönetim.",
        h1: "Google Hotel Ads Yönetimi",
        intro: "Misafir Google'da otelinizi aradığında yalnızca acentelerin fiyatını görmesin. Kendi sitenizin fiyatını da aynı listede gösteriyoruz.",
        quick: {
            q: "Google Hotel Ads nedir?",
            a: "Google araması ve Haritalar'da bir otelin oda fiyatlarını ve rezervasyon seçeneklerini listeleyen reklam alanıdır. Görünmek için fiyat ve müsaitlik bilgisinin Google'a bir bağlantı partneri ya da Hotel Center hesabı üzerinden doğrudan iletilmesi gerekir.",
        },
        sections: [
            {
                h2: "2026'da neler değişti?",
                bullets: [
                    "Üçüncü taraf fiyat (third-party rates) özelliği 30 Eylül 2026'dan sonra kaldırıldı. Buna bağlı kampanyalar Hotel Ads alanlarında yayınlanmıyor; doğrudan fiyat akışı kurmak gerekiyor.",
                    "Google, otel kampanyalarını 2026'nın son çeyreğinden itibaren Seyahat için yeni Arama kampanyalarına taşıyacağını duyurdu.",
                    "Seyahat hedefli Performance Max, arama, görüntülü ağ ve YouTube gibi alanları tek kampanyada kullanır.",
                ],
                text: "Kampanyanız durduysa ya da geçiş uyarısı aldıysanız önce fiyat akışını ve kampanya yapısını kontrol ediyoruz.",
            },
        ],
        steps: [
            ["Bağlantı kontrolü", "Rezervasyon motorunuzun ya da kanal yöneticinizin Google fiyat akışını destekleyip desteklemediğine bakarız."],
            ["Hotel Center ve Google Ads", "Hesapları bağlar, fiyat doğruluğunu kontrol ederiz."],
            ["Kampanya", "Pazar, tarih ve doluluk dönemine göre teklif planı kurarız."],
            ["Ölçüm", "Rezervasyon ve gelir takibiyle acente komisyonuna karşı maliyeti izleriz."],
        ],
        faq: [
            ["Ücretsiz rezervasyon bağlantısı da var mı?", "Google otel sonuçlarında ücretsiz rezervasyon bağlantıları da bulunur. Fiyat akışı doğru kurulduğunda ücretli reklamın yanında bundan da yararlanılabilir."],
            ["Küçük otel için mantıklı mı?", "Doğrudan online rezervasyon alabilen ve fiyat akışı sağlayabilen küçük oteller de yararlanabilir."],
        ],
        sources: [
            ["Hotel Center Yardım: üçüncü taraf fiyatlar", "https://support.google.com/hotelprices/answer/14310302"],
            ["Google Ads Yardım: Seyahat hedefli Performance Max", "https://support.google.com/google-ads/answer/12200336"],
        ],
        related: [["Otel ve turizm dijital pazarlama", "/hizmetler/otel-turizm-dijital-pazarlama"], TRACK],
    },
    {
        slug: "koddi",
        metaTitle: "Koddi Yönetimi: Otel Metasearch ve Commerce Media",
        metaDesc: "Koddi nedir? Otel metasearch kampanyaları, Sabre GDS sponsorlu listeler ve commerce media reklamlarında Koddi ile yönetim danışmanlığı.",
        h1: "Koddi ile Metasearch ve Commerce Media",
        intro: "Birden fazla otel ya da yüksek hacimli kampanya yönetiyorsanız, metasearch ve satış platformu reklamlarını tek yapıdan yönetmek zaman ve bütçe kazandırır.",
        quick: {
            q: "Koddi nedir?",
            a: "Koddi, commerce media reklam altyapısı sunan bir platformdur. Otel tarafında Google Hotel Ads, Tripadvisor ve trivago gibi metasearch kanallarındaki teklif yönetimi için kullanılır; 2026'da Sabre sponsorlu listelerini de Koddi üzerinden erişilebilir hale getirmiştir.",
        },
        sections: [
            {
                h2: "Kimler için anlamlı?",
                bullets: [
                    "Birden fazla tesisi olan otel grupları ve zincirler",
                    "Birkaç metasearch kanalını birlikte yöneten gelir ve pazarlama ekipleri",
                    "Satış platformlarında sponsorlu listeleme yapan büyük markalar",
                ],
                text: "Tek tesisli küçük otellerde genellikle doğrudan Google Hotel Ads ya da bağlantı partnerinin araçlarıyla başlamak daha verimlidir.",
            },
        ],
        steps: [
            ["Uygunluk", "Hacim, tesis sayısı ve erişim koşullarını değerlendiririz."],
            ["Veri akışı", "Fiyat, müsaitlik ve dönüşüm verisini kontrol ederiz."],
            ["Teklif stratejisi", "Pazar ve döneme göre hedef maliyet belirleriz."],
            ["Raporlama", "Kanal bazında rezervasyon ve geliri karşılaştırırız."],
        ],
        faq: [
            ["Koddi hesabı herkes açabilir mi?", "Kurumsal bir platformdur; erişim ve koşullar Koddi ile yapılan anlaşmaya bağlıdır. İhtiyacınıza uygun yolu keşif görüşmesinde netleştiririz."],
            ["Google Hotel Ads yerine mi geçer?", "Hayır. Google Hotel Ads bir reklam alanıdır; Koddi bu ve benzeri alanları yönetmek için kullanılan bir platformdur."],
        ],
        sources: [
            ["Koddi ve Sabre Sponsored Listings duyurusu", "https://www.globenewswire.com/news-release/2026/09/22/3366268/0/en/sabre-sponsored-listings-now-available-through-koddi-demand.html"],
            ["Koddi Search Ads 360 entegrasyonu duyurusu", "https://www.globenewswire.com/news-release/2026/06/17/3313390/0/en/koddi-expands-commerce-media-access-through-new-search-ads-360-integration.html"],
        ],
        related: [["Google Hotel Ads yönetimi", "/reklam-platformlari/google-hotel-ads"], ["Otel ve turizm dijital pazarlama", "/hizmetler/otel-turizm-dijital-pazarlama"]],
    },
    {
        slug: "yandex-reklamlari",
        metaTitle: "Yandex Reklamları (Yandex Direct) Ajansı ve Yönetimi",
        metaDesc: "Yandex Direct ile Rusça konuşan turist, hasta ve müşterilere ulaşın. Arama ve Yandex Reklam Ağı kampanyaları, Rusça reklam metni ve ölçüm.",
        h1: "Yandex Reklamları Yönetimi",
        intro: "Rusya ve Rusça konuşan pazarlardan müşteri bekliyorsanız, onların kullandığı arama motorunda görünmeniz gerekir. Kampanyayı Rusça açılış sayfasıyla birlikte planlıyoruz.",
        quick: {
            q: "Yandex reklamı nasıl verilir?",
            a: "Yandex Direct hesabı açılır, reklamveren kimlik ve gerekirse şirket belgeleriyle doğrulanır, bakiye yüklenir ve arama ya da Yandex Reklam Ağı kampanyaları kurulur. Arama reklamları genellikle tıklama başına ücretlendirilir.",
        },
        sections: [
            {
                h2: "Nerede işe yarar?",
                cards: [
                    ["Otel ve tur", "Rusça konuşan misafire erken rezervasyon ve sezon kampanyaları."],
                    ["Sağlık turizmi", "Rusça tedavi aramaları; sağlık reklam kuralları ve belge şartları önceden kontrol edilir."],
                    ["İhracat ve B2B", "Rusça konuşan pazarlarda ürün ve tedarikçi aramaları."],
                    ["Türkiye", "Yandex kullanan yerli kullanıcılar için ek arama hacmi."],
                ],
            },
        ],
        steps: [
            ["Pazar araştırması", "Rusça arama kelimeleri ve maliyetleri."],
            ["Sayfa", "Rusça açılış sayfası ve iletişim kanalı."],
            ["Hesap", "Doğrulama, para birimi ve ödeme yöntemi."],
            ["Kampanya ve ölçüm", "Yandex Metrica ve GA4 ile dönüşüm takibi."],
        ],
        faq: [
            ["Rusça bilmiyoruz, başvurular ne olacak?", "Reklamdan önce yanıt sürecini planlamak gerekir: Rusça konuşan bir ekip üyesi ya da çeviri destekli mesajlaşma."],
            ["Ödeme nasıl yapılıyor?", "Kullanılabilen para birimi ve yöntemler hesabın kayıt ülkesine göre değişir; hesap açmadan önce güncel seçenekleri kontrol ederiz."],
        ],
        sources: [["Yandex Direct: Türkiye reklam yayın kuralları", "https://yandex.com.tr/legal/direct_display_rules/en/?lang=en"], ["Yandex Direct: ödeme yöntemleri", "https://yandex.com.tr/support/direct/en/payments/payment-methods.html?lang=en"]],
        related: [["Sağlık turizminde çok dilli SEO", "/blog/saglik-turizmi-cok-dilli-seo-hreflang"], PERF],
    },
    {
        slug: "programatik-reklam",
        metaTitle: "Programatik Reklam Ajansı: Display, Video ve CTV",
        metaDesc: "Programatik reklam nedir? DSP ile display, video, bağlantılı TV ve ses envanteri satın alma, marka güvenliği, görünürlük ve ölçüm yönetimi.",
        h1: "Programatik Reklam Yönetimi",
        intro: "Binlerce site, uygulama ve ekrandaki reklam alanını tek panelden, hedef kitle ve kalite kurallarıyla satın alıyoruz.",
        quick: {
            q: "Programatik reklam nedir?",
            a: "Reklam alanlarının yazılım aracılığıyla, çoğu zaman anlık açık artırmayla satın alınmasıdır. Reklamveren bir talep tarafı platformu (DSP) kullanır; görsel, video, bağlantılı TV, ses ve dijital açık hava gibi envanterlere erişebilir.",
        },
        sections: [],
        table: {
            h2: "Satın alma yöntemleri",
            head: ["Yöntem", "Nasıl işler", "Ne zaman"],
            rows: [
                ["Açık artırma", "Geniş envanterde anlık teklif", "Erişim ve test"],
                ["Özel pazar yeri (PMP)", "Seçili yayıncıların davetli artırması", "Kalite ve marka güvenliği"],
                ["Tercihli anlaşma", "Önceden belirlenen fiyatla öncelik", "Belirli yayıncı hedefi"],
                ["Garantili satın alma", "Sabit fiyat ve gösterim taahhüdü", "Lansman ve büyük kampanya"],
            ],
        },
        steps: [
            ["Hedef ve ölçüt", "Bilinirlik mi dönüşüm mü, neyi başarı sayacağız."],
            ["Envanter ve güvenlik", "Site listeleri, hariç tutmalar, sıklık sınırı."],
            ["Kreatif", "Farklı boyut ve formatlar."],
            ["Optimizasyon", "Görünürlük, maliyet ve dönüşüm verisine göre düzenleme."],
        ],
        faq: [
            ["Google Görüntülü Reklam Ağı ile farkı ne?", "Programatik DSP'ler birden çok envanter kaynağına ve anlaşma türüne erişir, hedefleme ve kontrol seçenekleri daha geniştir."],
            ["Minimum bütçe var mı?", "Platforma ve satın alma yöntemine göre değişir. Sınırlı bütçede öncelik genellikle Google ve Meta olmalıdır."],
        ],
        related: [["DV360 yönetimi", "/reklam-platformlari/dv360"], ["Remarketing nedir?", "/blog/remarketing-yeniden-pazarlama-nedir"], PERF],
    },
    {
        slug: "dv360",
        metaTitle: "DV360 (Display & Video 360) Yönetimi ve Danışmanlığı",
        metaDesc: "DV360 nedir, Google Ads'ten farkı ne? Display, video, CTV ve programatik anlaşmalar için Display & Video 360 kampanya yönetimi.",
        h1: "DV360 (Display & Video 360) Yönetimi",
        intro: "Video ve görüntülü reklamda daha fazla kontrol isteyen markalar için Google'ın talep tarafı platformunda kampanya planlama ve optimizasyon.",
        quick: {
            q: "DV360 ile Google Ads arasındaki fark nedir?",
            a: "Google Ads arama, YouTube ve Google envanterinde self servis reklam platformudur. DV360 ise Google Marketing Platform içindeki talep tarafı platformudur; üçüncü taraf borsalar, özel yayıncı anlaşmaları, bağlantılı TV ve ayrıntılı sıklık ve marka güvenliği kontrolü sunar.",
        },
        sections: [
            {
                h2: "DV360 ne zaman mantıklı?",
                bullets: [
                    "Video ve görüntülü bütçesi anlamlı bir düzeye ulaştığında",
                    "Bağlantılı TV veya özel yayıncı anlaşmaları gerektiğinde",
                    "Birden fazla kanalda sıklığı tek yerden yönetmek istendiğinde",
                    "Birden fazla ülkede marka kampanyası yürütülürken",
                ],
                text: "DV360, Google Ads gibi herkesin doğrudan açabildiği bir hesap değildir; erişim yolunu ve uygunluğunu keşif görüşmesinde netleştiririz.",
            },
        ],
        steps: [
            ["İhtiyaç analizi", "DV360'ın gerçekten gerekip gerekmediğine bakarız."],
            ["Kurulum", "Erişim, Floodlight ya da dönüşüm ölçümü."],
            ["Planlama", "Kitle, envanter, anlaşma ve sıklık."],
            ["Yönetim", "Düzenli optimizasyon ve raporlama."],
        ],
        faq: [
            ["YouTube reklamı için DV360 şart mı?", "Hayır. Çoğu işletme için Google Ads yeterlidir."],
            ["Rapor nasıl alınıyor?", "Erişim, sıklık, görünürlük ve dönüşüm metriklerini hedefinize göre raporlarız."],
        ],
        related: [["Programatik reklam", "/reklam-platformlari/programatik-reklam"], ["Google Ads yönetimi", "/hizmetler/google-ads-yonetimi"], TRACK],
    },
    {
        slug: "taboola-reklamlari",
        metaTitle: "Taboola Reklamları: Native Reklam Yönetimi",
        metaDesc: "Taboola reklamı nasıl verilir? Haber ve yayıncı sitelerinde native reklam, Realize performans platformu, başlık-görsel testi ve ölçüm.",
        h1: "Taboola Reklamları Yönetimi",
        intro: "Haber okurken 'önerilen içerik' alanında markanızı gösterin. Reklama karşı kör olmuş kitleye içerikle ulaşmanın yolu.",
        quick: {
            q: "Taboola reklamı nedir?",
            a: "Yayıncı sitelerinin içerik akışında ve yazı sonlarında, editoryal içeriğe benzer görünümde yayınlanan native reklamdır. Taboola performans odaklı reklam platformunu Realize adıyla sunar.",
        },
        sections: [
            {
                h2: "Başarıyı ne belirler?",
                bullets: [
                    "Merak uyandıran ama yanıltmayan başlık ve görsel çeşitliliği",
                    "Reklamdan sonra satışa zorlamayan, bilgi veren bir ara sayfa veya rehber",
                    "Yayıncı bazında performans takibi ve verimsiz sitelerin çıkarılması",
                    "Dönüşüm pikseli ve sunucu taraflı ölçüm",
                ],
            },
        ],
        steps: [
            ["İçerik açısı", "Kitlenin merak ettiği konuları belirleriz."],
            ["Kreatif seti", "Birçok başlık ve görsel hazırlarız."],
            ["Test", "Sınırlı bütçeyle yayıncı ve mesaj testi."],
            ["Ölçekleme", "Dönüşüm maliyetine göre bütçe artışı."],
        ],
        faq: [
            ["Hangi işletmelere uygun?", "Anlatılması gereken ürün ve hizmetlere: seyahat, eğitim, finans dışı hizmetler, yüksek ilgili e-ticaret ürünleri. Kısıtlı sektörleri önceden kontrol ederiz."],
            ["Doğrudan satış getirir mi?", "Getirebilir ama keşif kanalıdır; yeniden pazarlama ile birlikte değerlendirmek daha doğrudur."],
        ],
        related: [["Landing page nedir?", "/blog/landing-page-nedir-yuksek-donusumlu-acilis-sayfasi"], PERF],
    },
    {
        slug: "richads-reklamlari",
        metaTitle: "RichAds Reklamları: Push, Popunder ve Native Yönetimi",
        metaDesc: "RichAds reklam formatları (push, in-page push, popunder, native, Telegram), hangi işletmeye uygun olduğu, riskler ve kalite kontrolü.",
        h1: "RichAds Reklam Yönetimi",
        intro: "Düşük maliyetli trafik testleri için push ve popunder ağı. Doğru işte işe yarar, yanlış işte bütçe yakar; bunu baştan söylüyoruz.",
        quick: {
            q: "RichAds nedir?",
            a: "Push, in-page push, popunder, native ve Telegram Mini App gibi formatlarda self servis reklam sunan bir ağdır. Tıklama maliyeti düşük olabilir ancak trafik kalitesi kaynağa göre çok değişir; yakın takip gerektirir.",
        },
        sections: [
            {
                h2: "Kime uygun, kime değil?",
                cards: [
                    ["Uygun olabilir", "Mobil uygulama, kampanya ürünü ve hızlı kanca testi yapan e-ticaret."],
                    ["Önermiyoruz", "Sağlık hizmetleri, premium markalar ve güvenin karar verdirdiği satışlar."],
                    ["Kalite kontrolü", "Kaynak bazında dönüşüm takibi, kara liste ve günlük bütçe sınırı."],
                    ["Marka güvenliği", "Popunder ve push formatlarının marka algısına etkisi baştan değerlendirilir."],
                ],
            },
        ],
        steps: [
            ["Uygunluk", "Ürün ve marka bu formatlara uygun mu karar veririz."],
            ["Takip", "Kaynak kimliğiyle dönüşüm ölçümü kurarız."],
            ["Küçük test", "Sıkı bütçe sınırıyla başlarız."],
            ["Temizlik", "Verimsiz kaynakları çıkarır, kalanları büyütürüz."],
        ],
        faq: [
            ["Neden Google yerine RichAds?", "Yerine değil, ek test kanalı olarak düşünülmelidir. Satın alma niyeti arama reklamlarında daha güçlüdür."],
            ["Ucuz tıklama ucuz satış mı?", "Her zaman değil. Başarıyı tıklama maliyetiyle değil, kârlı dönüşümle ölçeriz."],
        ],
        related: [["E-ticaret performans paketleri", "/e-ticaret/performans-paketleri"], ["Dönüşüm oranı optimizasyonu", "/blog/donusum-orani-optimizasyonu-temelleri"]],
    },
];
