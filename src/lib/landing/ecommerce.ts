import type { LandingContent } from "@/lib/landing/types";
import { TIER_SETS } from "@/lib/sector-tiers";

const BLOG_SEO: [string, string] = ["E-ticaret siteleri için SEO kontrol listesi", "/blog/e-ticaret-seo-kontrol-listesi"];
const BLOG_CRO: [string, string] = ["Dönüşüm oranı optimizasyonu (CRO) temelleri", "/blog/donusum-orani-optimizasyonu-temelleri"];
const BLOG_MERCHANT: [string, string] = ["Google Merchant Center ve Alışveriş reklamları", "/blog/google-merchant-center-shopping-reklamlari-rehberi"];
const BLOG_PMAX: [string, string] = ["Performance Max kampanyaları rehberi", "/blog/performance-max-kampanyalari-rehberi"];
const BLOG_REMARKETING: [string, string] = ["Remarketing nedir, nasıl kurulur?", "/blog/remarketing-yeniden-pazarlama-nedir"];

export const ECOMMERCE_HUB_CONTENT: LandingContent = {
    slug: "",
    metaTitle: "E-ticaret Ajansı: Reklam, SEO ve Pazaryeri Yönetimi",
    metaDesc: "E-ticaret siteleri ve pazaryeri satıcıları için reklam yönetimi, SEO, GEO, site kurulumu, Trendyol ve Hepsiburada mağaza yönetimi.",
    h1: "E-ticaret Pazarlama ve Mağaza Yönetimi",
    intro: "Kendi sitenizde ya da pazaryerinde satış yapın; trafik, listeleme, reklam ve ölçümü tek ekiple yönetin. Hedef yalnızca ciro değil, kârlı büyüme.",
    quick: {
        q: "E-ticaret ajansı ne yapar?",
        a: "E-ticaret sitenize ve pazaryeri mağazalarınıza müşteri getirir ve satışa dönmesi için çalışır: reklam yönetimi, SEO, ürün listeleme, kampanya takvimi, site yönetimi ve ölçüm. Auryn Dijital bu işleri ayrı ayrı ya da birlikte üstlenir.",
    },
    sections: [],
    steps: [
        ["İnceleme", "Ürün, kâr marjı, mevcut kanallar ve ölçüm durumunu çıkarırız."],
        ["Plan", "Hangi kanalda hangi ürünle büyüneceğini ve bütçeyi belirleriz."],
        ["Kurulum", "Takip, katalog ve mağaza eksiklerini tamamlarız."],
        ["Büyütme", "Reklam, içerik ve listelemeyi sonuçlara göre iyileştiririz."],
    ],
    faq: [
        ["Kendi sitem mi, pazaryeri mi?", "Pazaryeri hazır trafik sağlar ama komisyon alır ve müşteri ilişkisi platformdadır. Kendi siteniz marka ve müşteri verisi kazandırır ama trafiği sizin getirmeniz gerekir. Birçok marka ikisini birlikte yürütür."],
        ["E-ticaret sitesi açarken yasal olarak neler gerekir?", "Başlıca başlıklar ETBİS kaydı, mesafeli satış sözleşmesi ve ön bilgilendirme, cayma hakkı, KVKK ve ticari ileti için İYS'dir. Güncel yükümlülükleri mali müşaviriniz ve hukuk danışmanınızla doğrulayın."],
        ["Küçük bir mağaza için de çalışır mısınız?", "Evet. Tek seans danışmanlık veya kurulum paketiyle başlanabilir."],
    ],
    related: [BLOG_SEO, BLOG_CRO, BLOG_MERCHANT],
};

export const ECOMMERCE_CONTENT: LandingContent[] = [
    {
        slug: "performans-paketleri",
        metaTitle: "E-ticaret Performans Pazarlama Paketleri",
        metaDesc: "E-ticaret için Google Ads, Meta ve TikTok reklam yönetimi paketleri. 7.000 ₺ + KDV'den başlayan aylık yönetim ücreti, satış ve ROAS ölçümü.",
        h1: "E-ticaret Performans Pazarlama Paketleri",
        intro: "Ürünlerinizi satın almaya yakın kişilere gösteren ve her kuruşun karşılığını ölçen reklam yönetimi paketleri.",
        quick: {
            q: "E-ticarette performans pazarlama paketi fiyatı ne kadar?",
            a: "Auryn Dijital'de aylık yönetim ücreti tek platform için 7.000 ₺, iki platform için 13.500 ₺, üç ve üzeri platform için 20.000 ₺ + KDV'dir. Reklam bütçesi ücrete dahil değildir.",
        },
        sections: [
            {
                h2: "E-ticarete özel yaptıklarımız",
                bullets: [
                    "Ürün feed'i ve Google Merchant Center kontrolü",
                    "Alışveriş ve Performance Max, Meta Advantage+ katalog kampanyaları",
                    "Sepeti terk eden ve ürün görüntüleyenlere dinamik yeniden pazarlama",
                    "Ürün kârlılığı ve stok durumuna göre bütçe dağılımı",
                    "Yalnızca platform ROAS'ı değil, toplam ciro ve reklam harcaması oranının takibi",
                ],
            },
        ],
        packages: { title: "Paketler ve Fiyatlar", intro: "Aylık yönetim ücretleridir; reklam bütçesi doğrudan platforma ödenir.", ids: ["performans-tek-platform", "performans-iki-platform", "performans-cok-platform"] },
        faq: [
            ["İyi bir ROAS değeri kaç olmalı?", "Tek bir doğru sayı yoktur. Ürün maliyeti, komisyon, kargo ve iade düşüldükten sonra başabaş ROAS'ınızı hesaplar, hedefi ona göre koyarız."],
            ["Hangi platformla başlamalıyım?", "İnsanların adıyla aradığı ürünlerde Google, görselle keşfedilen ürünlerde Meta veya TikTok genellikle daha iyi bir başlangıçtır. Küçük testle doğrularız."],
            ["Satışlar garanti mi?", "Hayır. Fiyat, ürün, stok ve site deneyimi sonucu doğrudan etkiler."],
        ],
        related: [BLOG_PMAX, BLOG_MERCHANT, BLOG_REMARKETING],
    },
    {
        slug: "mentorluk-paketleri",
        metaTitle: "E-ticaret Mentörlük ve Danışmanlık Paketleri",
        metaDesc: "E-ticaretini kendi yöneten markalar için mentörlük: strateji seansı, aylık danışmanlık ve ekip eğitimi. Pazaryeri, reklam, kârlılık.",
        h1: "E-ticaret Mentörlük Paketleri",
        intro: "Mağazayı siz yönetin, yol haritasını ve kontrolü birlikte yapalım. Yeni başlayanlar ve büyümede tıkanan ekipler için.",
        quick: {
            q: "E-ticaret mentörlüğü kimlere uygun?",
            a: "İşi kendi ekibiyle yürüten ama pazaryeri, reklam, fiyatlama veya ölçüm konusunda düzenli yön gösterilmesini isteyen işletmelere uygundur. Uygulamayı siz yaparsınız, biz öncelikleri belirlemenize ve hataları erken görmenize yardım ederiz.",
        },
        sections: [
            {
                h2: "Seanslarda neleri çalışıyoruz?",
                cards: [
                    ["Kârlılık", "Komisyon, kargo, iade ve reklam sonrası ürün bazında gerçek kâr."],
                    ["Kanal planı", "Site, Trendyol, Hepsiburada ve sosyal satış için öncelik sırası."],
                    ["Reklam", "Hesap yapısı, takip ve bütçe kararları."],
                    ["Operasyon", "Stok, sipariş, müşteri soruları ve kampanya takvimi düzeni."],
                ],
            },
        ],
        tiers: { title: "Mentörlük Paketleri", intro: "Kapsamı ihtiyacınıza göre netleştirip fiyat veriyoruz.", items: TIER_SETS.eticaretMentorluk },
        faq: [
            ["Henüz satışa başlamadım, katılabilir miyim?", "Evet. Ürün, fiyat ve kanal seçimini satışa çıkmadan önce yapmak daha az maliyetlidir."],
            ["Mentörlükte uygulama da yapıyor musunuz?", "Hayır, uygulama sizdedir. Uygulamayı da isterseniz yönetim paketlerine geçilebilir."],
        ],
        related: [BLOG_CRO, ["Dijital pazarlama bütçesi nasıl belirlenir?", "/blog/dijital-pazarlama-butcesi-nasil-belirlenir"]],
    },
    {
        slug: "ciro-odakli-paketler",
        metaTitle: "Ciro Odaklı E-ticaret Yönetimi Paketleri",
        metaDesc: "Sabit yönetim ücreti ve ciroya bağlı başarı payıyla e-ticaret yönetimi. Net ciro tanımı, ölçüm kuralları ve uygunluk koşulları.",
        h1: "Ciro Odaklı E-ticaret Paketleri",
        intro: "Ajans kazancının bir bölümünü sizin satışınıza bağlayan çalışma modeli. Aynı hedefe bakar, ölçüm kurallarını baştan yazılı hale getiririz.",
        quick: {
            q: "Ciro odaklı ajans modeli nasıl çalışır?",
            a: "Aylık sabit bir yönetim ücretine ek olarak, sözleşmede tanımlanan net ciro üzerinden bir başarı payı ödenir. Oranlar kâr marjınıza, mevcut satış hacminize ve kapsamdaki kanallara göre belirlenir.",
        },
        sections: [
            {
                h2: "Sözleşmede netleştirdiklerimiz",
                bullets: [
                    "Net ciro tanımı: iptal, iade, KDV ve kargo nasıl hesaplanacak",
                    "Hangi kanalların ve satışların kapsama girdiği",
                    "Başlangıç (baz) cirosu ve ölçüm kaynağı",
                    "Reklam bütçesini kimin karşılayacağı",
                    "Süre, değerlendirme dönemi ve ayrılma koşulları",
                ],
            },
            { h2: "Kimler için uygun?", text: "Ürünü talep gören, stok ve sevkiyatı sürdürebilen, kâr marjı başarı payını karşılayan ve satış verisini paylaşabilen markalar için uygundur. Henüz satışı olmayan mağazalarda önce kurulum paketiyle başlamayı öneririz." },
        ],
        tiers: { title: "Model Seçenekleri", intro: "Ücret ve oranlar ön incelemeden sonra yazılı teklif olarak iletilir.", items: TIER_SETS.ciro },
        faq: [
            ["Sadece satış üzerinden ödeme yapabilir miyim?", "Modelimiz sabit ücret ve başarı payından oluşur. Sabit kısım düzenli emeği, pay ise sonucu karşılar."],
            ["Ciro artışı garanti ediliyor mu?", "Hayır. Model ortak teşvik yaratır ama stok, fiyat, ürün ve pazar koşulları sonucu etkiler."],
        ],
        related: [BLOG_CRO, BLOG_PMAX],
    },
    {
        slug: "seo",
        metaTitle: "E-ticaret SEO Hizmeti",
        metaDesc: "Kategori ve ürün sayfaları için e-ticaret SEO'su: teknik altyapı, filtre ve canonical yönetimi, içerik, ürün yapılandırılmış verisi.",
        h1: "E-ticaret SEO Hizmeti",
        intro: "Kategori ve ürün sayfalarınızın Google'da reklamsız bulunması için teknik, içerik ve yapı çalışması.",
        quick: {
            q: "E-ticaret SEO'su nedir?",
            a: "Online mağazanın kategori, ürün ve rehber sayfalarının arama motorlarında görünmesi için yapılan çalışmadır. Kurumsal sitelerden farkı; filtre ve varyant kaynaklı kopya sayfalar, stoktan çıkan ürünler ve çok sayıda URL'nin yönetilmesidir.",
        },
        sections: [
            {
                h2: "Odak alanları",
                cards: [
                    ["Kategori sayfaları", "Arama talebine göre kategori ağacı, başlık ve açıklayıcı içerik."],
                    ["Teknik kontrol", "Filtre parametreleri, canonical, sayfalama, hız ve tarama bütçesi."],
                    ["Ürün sayfaları", "Özgün açıklama, görsel alt metni, fiyat ve stok yapılandırılmış verisi."],
                    ["İçerik", "Satın alma öncesi soruları yanıtlayan rehberler ve iç linkleme."],
                ],
            },
        ],
        packages: { title: "SEO Paketleri", intro: "Ürün ve kategori sayısı kapsamı etkiler. Büyük kataloglar için SEO Kurumsal paketi uygundur.", ids: ["seo-baslangic", "seo-profesyonel", "seo-kurumsal"] },
        faq: [
            ["Stoktan kalkan ürün sayfasını silmeli miyim?", "Geri gelecekse sayfayı koruyun. Kalıcı kalktıysa yakın bir ürün veya kategoriye yönlendirmek genellikle daha iyidir."],
            ["Üreticinin ürün açıklamasını kullanabilir miyim?", "Aynı metin çok sitede bulunduğu için ayrışmanız zorlaşır. Öncelikli ürünlerde özgün açıklama öneririz."],
            ["Sonuç ne zaman görülür?", "Teknik düzeltmeler haftalar içinde etki edebilir; rekabetli kategorilerde aylar sürer."],
        ],
        related: [BLOG_SEO, ["Schema markup rehberi", "/blog/schema-markup-yapilandirilmis-veri-rehberi"], ["Anahtar kelime kanibalizasyonu", "/blog/anahtar-kelime-kanibalizasyonu-nedir"]],
    },
    {
        slug: "geo",
        metaTitle: "E-ticaret GEO: Ürünleriniz Yapay Zeka Aramalarında",
        metaDesc: "Ürün ve markanızın ChatGPT, Google AI Overviews ve yapay zeka alışveriş önerilerinde görünme olasılığını artıran e-ticaret GEO çalışması.",
        h1: "E-ticaret İçin GEO (Yapay Zeka Arama Görünürlüğü)",
        intro: "Alışveriş yapan kişi artık 'hangisini almalıyım?' sorusunu yapay zekaya da soruyor. Ürün bilginizin okunabilir, tutarlı ve güvenilir olmasını sağlıyoruz.",
        quick: {
            q: "Ürünlerim ChatGPT'de nasıl önerilir?",
            a: "Ürün sayfaları arama botlarına açık olmalı; özellik, fiyat, stok, kargo ve iade bilgisi metin ve yapılandırılmış veri olarak net verilmeli; gerçek müşteri yorumları ve bağımsız kaynaklarda marka bilgisi bulunmalıdır. Öneriye girmeyi hiç kimse garanti edemez.",
        },
        sections: [
            {
                h2: "Neler yapıyoruz?",
                bullets: [
                    "Arama botlarının (OAI-SearchBot, Googlebot, Bingbot) erişim kontrolü",
                    "Product, Offer ve değerlendirme yapılandırılmış verisi",
                    "Ürün feed'lerinde eksik özellik, GTIN ve açıklamaların tamamlanması",
                    "Karşılaştırma ve 'nasıl seçilir' rehberleri",
                    "Marka hakkında dış kaynaklarda doğru bilgi için dijital PR",
                    "Örnek alışveriş sorularıyla görünürlük kontrolü ve yapay zeka trafiğinin ölçümü",
                ],
            },
        ],
        faq: [
            ["Pazaryerindeki ürünlerim için de geçerli mi?", "Pazaryeri sayfasının teknik yapısını siz kontrol edemezsiniz. Başlık, özellik ve görselleri eksiksiz girmek ve kendi sitenizde de ürün bilgisini yayınlamak sizin elinizdedir."],
            ["ChatGPT'ye reklam vererek görünebilir miyim?", "Evet, Türkiye'deki şirketler reklam hesabı açabiliyor. Reklam, organik yanıttan ayrıdır ve onu etkilemez."],
        ],
        related: [["ChatGPT reklamları", "/hizmetler/chatgpt-reklamlari"], ["GEO nedir?", "/blog/geo-nedir-yapay-zeka-aramalarinda-gorunur-olmak"], ["Schema markup rehberi", "/blog/schema-markup-yapilandirilmis-veri-rehberi"]],
    },
    {
        slug: "sosyal-medya-yonetimi",
        metaTitle: "E-ticaret Sosyal Medya Yönetimi",
        metaDesc: "E-ticaret markaları için Instagram ve TikTok içerik planı, ürün videoları, kampanya iletişimi, etiketleme ve satışa bağlanan ölçüm.",
        h1: "E-ticaret Sosyal Medya Yönetimi",
        intro: "Ürünü kullanırken gösteren, soruları yanıtlayan ve mağazaya yönlendiren sosyal medya düzeni.",
        quick: {
            q: "E-ticaret markası sosyal medyada ne paylaşmalı?",
            a: "Ürünün kullanım videoları, karşılaştırma ve kombin fikirleri, müşteri içerikleri, sık sorulan sorular ve kampanya duyuruları dengeli biçimde paylaşılmalıdır. İyi performans gösteren organik videolar reklam olarak da kullanılabilir.",
        },
        sections: [
            {
                h2: "Hizmet kapsamı",
                bullets: [
                    "Kampanya takvimine bağlı aylık içerik planı",
                    "Reels ve TikTok için ürün videosu senaryoları",
                    "Üretici (creator) ve kullanıcı içeriği iş birlikleri",
                    "UTM ile sosyal medyadan gelen satışın takibi",
                    "Yorum ve mesajlar için yanıt akışı",
                ],
            },
        ],
        faq: [
            ["Takipçi sayım az, satış gelir mi?", "Kısa videolar takipçi olmayanlara da ulaşabilir. Yine de satış için organik içeriği reklamla desteklemek çoğu zaman gerekir."],
            ["Çekimleri kim yapıyor?", "Ürün elinizde olduğu için senaryo ve planı biz hazırlayıp çekim düzenini birlikte kurarız; kapsam teklifte belirtilir."],
        ],
        related: [["TikTok Spark Ads nedir?", "/blog/tiktok-spark-ads-nedir-nasil-kullanilir"], ["TikTok reklamları", "/hizmetler/tiktok-reklamlari"], ["Sosyal medya içerik takvimi", "/blog/sosyal-medya-icerik-takvimi-olusturma"]],
    },
    {
        slug: "kurulum-paketleri",
        metaTitle: "E-ticaret Kurulum Paketleri",
        metaDesc: "Pazaryeri mağaza açılışı, GA4 e-ticaret takibi, Merchant Center, Meta katalog ve sıfırdan online satış kurulumu paketleri.",
        h1: "E-ticaret Kurulum Paketleri",
        intro: "Satışa başlamadan önce ya da eksikleri kapatmak için: mağaza, katalog, ölçüm ve reklam altyapısını doğru kuruyoruz.",
        quick: {
            q: "E-ticarete başlamak için neler kurulmalı?",
            a: "Satış kanalı (site veya pazaryeri mağazası), ödeme ve kargo, yasal metinler, ürün listelemeleri, satış takibi (GA4 ve reklam pikselleri) ve ürün kataloğu kurulmalıdır.",
        },
        sections: [
            {
                h2: "Sizden gerekenler",
                bullets: [
                    "Şirket ve vergi bilgileri (pazaryeri başvurusu için)",
                    "Ürün listesi, fiyat, stok ve görseller",
                    "Kargo ve iade süreciniz",
                    "Marka varlıkları: logo, renk ve varsa alan adı",
                ],
            },
        ],
        tiers: { title: "Kurulum Paketleri", intro: "Ürün sayısı ve entegrasyon ihtiyacına göre teklif veriyoruz. Platform ve yazılım ücretleri ayrıdır.", items: TIER_SETS.kurulum },
        faq: [
            ["Şirketim yok, pazaryerinde satış yapabilir miyim?", "Pazaryerleri genellikle vergi mükellefiyeti ister. Güncel başvuru koşullarını platformdan ve mali müşavirinizden doğrulayın."],
            ["Kurulumdan sonra ne oluyor?", "İsterseniz kendiniz devam edersiniz, isterseniz site veya mağaza yönetimi hizmetine geçilir."],
        ],
        related: [BLOG_MERCHANT, ["Google Analytics 4 kurulum rehberi", "/blog/google-analytics-4-kurulum-rehberi"]],
    },
    {
        slug: "site-yonetimi",
        metaTitle: "E-ticaret Site Yönetimi Hizmeti",
        metaDesc: "E-ticaret sitenizin ürün girişi, stok ve fiyat güncellemesi, kampanya, görsel, teknik kontrol ve raporlama yönetimi.",
        h1: "E-ticaret Site Yönetimi",
        intro: "Ürün girişi, kampanya kurulumu, ana sayfa düzeni ve teknik takip gibi günlük işleri ekibiniz adına yürütüyoruz.",
        quick: {
            q: "E-ticaret site yönetimi neleri kapsar?",
            a: "Ürün ekleme ve güncelleme, kategori düzeni, kampanya ve kupon kurulumu, banner yerleşimi, sipariş akışının kontrolü, temel teknik hata takibi ve performans raporunu kapsar.",
        },
        sections: [
            {
                h2: "Aylık iş akışı",
                cards: [
                    ["Katalog", "Yeni ürün, açıklama, görsel, stok ve fiyat güncellemeleri."],
                    ["Kampanya", "İndirim, kupon, ana sayfa ve kategori vitrini."],
                    ["Kontrol", "Ödeme adımı, kırık bağlantı, hız ve takip etiketleri."],
                    ["Rapor", "Satış, dönüşüm oranı, sepet ortalaması ve öneriler."],
                ],
            },
        ],
        faq: [
            ["Hangi altyapılarla çalışıyorsunuz?", "Shopify, ikas, Ticimax ve WooCommerce gibi yaygın altyapılar için planlama yapıyoruz. Altyapınızı görüşmede birlikte kontrol ederiz."],
            ["Müşteri hizmetleri dahil mi?", "Varsayılan kapsamda değildir; ihtiyaca göre ayrıca konuşulur."],
        ],
        related: [BLOG_CRO, ["Core Web Vitals SEO'yu nasıl etkiler?", "/blog/core-web-vitals-seo-etkisi"]],
    },
    {
        slug: "e-ticaret-sitesi-paketleri",
        metaTitle: "E-ticaret Sitesi Kurulum Paketleri",
        metaDesc: "Satışa hazır, mobil uyumlu ve SEO altyapılı e-ticaret sitesi paketleri: hazır altyapı, markaya özel tema ve özel geliştirme.",
        h1: "E-ticaret Sitesi Paketleri",
        intro: "Ürün sayınıza, bütçenize ve büyüme planınıza uygun e-ticaret sitesi. Tasarım, ödeme, kargo, ölçüm ve SEO temeli birlikte teslim edilir.",
        quick: {
            q: "Hazır e-ticaret altyapısı mı, özel yazılım mı?",
            a: "Çoğu küçük ve orta ölçekli marka için hazır altyapı daha hızlı ve ekonomiktir. Özel iş akışı, B2B fiyatlama veya karmaşık entegrasyon gerekiyorsa özel geliştirme değerlendirilmelidir.",
        },
        sections: [
            {
                h2: "Her pakette dikkat ettiklerimiz",
                bullets: [
                    "Mobil öncelikli tasarım ve kısa ödeme adımı",
                    "Arama motoru için temiz kategori ve ürün URL'leri",
                    "Satış takibi: GA4 e-ticaret ve reklam dönüşümleri",
                    "Mesafeli satış, iade ve KVKK metinleri için alanlar",
                ],
            },
        ],
        tiers: { title: "Site Paketleri", intro: "Altyapı lisansı, ödeme komisyonu ve alan adı ücretleri teklife dahil değildir; teklifte ayrıca belirtilir.", items: TIER_SETS.site },
        faq: [
            ["Site kime ait olacak?", "Alan adı ve mağaza hesabının sizin adınıza açılmasını öneririz."],
            ["Pazaryeri ile stok eşitlenebilir mi?", "Altyapı veya entegrasyon yazılımı destekliyorsa evet. Uygun çözümü ürün ve kanal sayınıza göre seçeriz."],
        ],
        related: [BLOG_SEO, ["Landing page nedir?", "/blog/landing-page-nedir-yuksek-donusumlu-acilis-sayfasi"]],
    },
    {
        slug: "trendyol-magaza-yonetimi",
        metaTitle: "Trendyol Mağaza Yönetimi",
        metaDesc: "Trendyol mağazanız için ürün listeleme, fiyat ve buybox takibi, kampanya katılımı, Trendyol reklamları, mağaza puanı ve kârlılık raporu.",
        h1: "Trendyol Mağaza Yönetimi",
        intro: "Listelemeden reklama, kampanyadan müşteri sorularına Trendyol mağazanızın günlük yönetimi. Ciroyla birlikte kârlılığı da takip ediyoruz.",
        quick: {
            q: "Trendyol mağaza yönetimi neleri kapsar?",
            a: "Ürün listeleme ve içerik optimizasyonu, stok ve fiyat takibi, kampanya seçimi, Trendyol reklam yönetimi, müşteri soruları ve değerlendirmelerin takibi ile komisyon, kargo ve iade sonrası kârlılık raporunu kapsar.",
        },
        sections: [
            {
                h2: "Çalışma alanları",
                cards: [
                    ["Listeleme", "Aranan kelimelere uygun başlık, eksiksiz özellik, doğru kategori ve kaliteli görsel."],
                    ["Fiyat ve buybox", "Rakip fiyat takibi ve zarar etmeden rekabet edecek alt sınır."],
                    ["Reklam ve kampanya", "Satıcı panelindeki reklam ve kampanya seçeneklerinin ürün kârlılığına göre yönetimi."],
                    ["Mağaza sağlığı", "Teslimat süresi, iptal, iade, müşteri sorusu ve değerlendirme takibi."],
                ],
            },
        ],
        steps: [
            ["Mağaza denetimi", "Ürün, puan, reklam ve kârlılık durumunu çıkarırız."],
            ["Düzeltme", "Öncelikli ürünlerin listelemelerini iyileştiririz."],
            ["Kampanya ve reklam", "Takvim ve bütçe planını uygularız."],
            ["Raporlama", "Satış, reklam maliyeti ve kârı düzenli paylaşırız."],
        ],
        faq: [
            ["Trendyol reklamı şart mı?", "Şart değil ama rekabetli kategorilerde görünürlüğü artırabilir. Kârlı kalmayacak ürünlere reklam vermeyiz."],
            ["Mağaza şifremi paylaşmam gerekir mi?", "Şifre paylaşımı yerine panelden yetkili kullanıcı tanımlamanızı öneririz."],
            ["Komisyon oranları ne kadar?", "Kategoriye ve dönemsel kampanyalara göre değişir; güncel oranı satıcı panelinizden alıp kârlılık hesabına ekleriz."],
        ],
        related: [["Hepsiburada mağaza yönetimi", "/e-ticaret/hepsiburada-magaza-yonetimi"], BLOG_CRO],
    },
    {
        slug: "hepsiburada-magaza-yonetimi",
        metaTitle: "Hepsiburada Mağaza Yönetimi",
        metaDesc: "Hepsiburada mağazanız için katalog ve listeleme, buybox ve fiyat takibi, kampanyalar, HepsiAd reklam yönetimi ve kârlılık raporu.",
        h1: "Hepsiburada Mağaza Yönetimi",
        intro: "Ürünlerinizin doğru katalogda, doğru fiyatla ve görünür olması için Hepsiburada mağazanızı yönetiyoruz.",
        quick: {
            q: "Hepsiburada mağaza yönetimi neleri kapsar?",
            a: "Katalog eşleştirme ve ürün açma, listeleme kalitesi, fiyat ve buybox takibi, kampanya katılımı, HepsiAd reklamları, sipariş performansı ve kârlılık raporlamasını kapsar.",
        },
        sections: [
            {
                h2: "Çalışma alanları",
                cards: [
                    ["Katalog", "Mevcut ürün kaydıyla doğru eşleştirme; yeni üründe eksiksiz özellik ve görsel."],
                    ["Buybox", "Fiyat, teslimat ve satıcı performansının birlikte takibi."],
                    ["HepsiAd", "Sponsorlu ürün ve panelde açık olan diğer reklam seçeneklerinin bütçe yönetimi."],
                    ["Operasyon takibi", "Kargo süresi, iptal, iade ve müşteri sorularının izlenmesi."],
                ],
            },
        ],
        steps: [
            ["Mağaza denetimi", "Katalog eşleşmesi, puan ve reklam hesabını inceleriz."],
            ["Düzeltme", "Hatalı eşleşme ve eksik içerikleri gideririz."],
            ["Kampanya ve reklam", "Kârlı ürünlere öncelik veren plan uygularız."],
            ["Raporlama", "Satış ve kârlılığı kanal bazında raporlarız."],
        ],
        faq: [
            ["Trendyol ve Hepsiburada'yı birlikte yönetebilir misiniz?", "Evet. Ortak stok ve fiyat planıyla iki mağazayı tek raporda takip edebiliriz."],
            ["Aynı ürünü birden fazla satıcı satıyorsa ne olur?", "Ürün sayfasında buybox için rekabet edilir. Yalnızca fiyat kırmak yerine teslimat ve satıcı performansını da iyileştirmek gerekir."],
        ],
        related: [["Trendyol mağaza yönetimi", "/e-ticaret/trendyol-magaza-yonetimi"], BLOG_CRO],
    },
];
