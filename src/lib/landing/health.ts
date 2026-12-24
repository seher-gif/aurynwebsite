import type { LandingContent } from "@/lib/landing/types";
import { TIER_SETS } from "@/lib/sector-tiers";

const BLOG_SEO: [string, string] = ["Sağlık turizmi SEO'su: klinikler için yol haritası", "/blog/saglik-turizmi-seo-rehberi"];
const BLOG_HREFLANG: [string, string] = ["Sağlık turizminde çok dilli SEO ve hreflang", "/blog/saglik-turizmi-cok-dilli-seo-hreflang"];
const BLOG_ADS: [string, string] = ["Sağlık turizmi reklamlarında Google ve Meta kuralları", "/blog/saglik-turizmi-reklam-kurallari-google-meta"];

export const HEALTH_CONTENT: LandingContent[] = [
    {
        slug: "performans-paketleri",
        metaTitle: "Sağlık Turizmi Performans Pazarlama Paketleri",
        metaDesc: "Klinik ve hastaneler için Google Ads ve Meta reklam yönetimi paketleri. Aylık 7.000 ₺ + KDV'den başlayan yönetim ücreti, uluslararası hasta talebi ölçümü.",
        h1: "Sağlık Turizmi Performans Pazarlama Paketleri",
        intro: "Yurt dışından hasta talebi toplamak isteyen klinik, hastane ve aracı kuruluşlar için reklam yönetimi paketleri. Hedef; tıklama değil, ulaşılabilir ve nitelikli başvuru.",
        quick: {
            q: "Sağlık turizminde performans pazarlama paketi neleri kapsar?",
            a: "Google Ads ve Meta gibi platformlarda ülke ve dil bazlı kampanya kurulumu, dönüşüm takibi, teklif ve reklam metni optimizasyonu ve aylık raporlamayı kapsar. Yönetim ücreti platform sayısına göre 7.000 ₺ ile 20.000 ₺ + KDV arasındadır; reklam bütçesi ayrıdır.",
        },
        sections: [
            {
                h2: "Sağlık turizmine özel neleri ekliyoruz?",
                bullets: [
                    "Hedef ülke ve dile göre ayrı kampanya ve açılış sayfası planı",
                    "Form, telefon ve WhatsApp başvurularının kaynağına göre ölçülmesi",
                    "Başvuru kalitesinin hasta danışmanı geri bildirimiyle izlenmesi",
                    "Reklam metinlerinin mevzuat ve platform sağlık politikalarına göre kontrolü",
                    "Kişisel sağlık durumuna dayalı hedefleme yapılmaması; hassas veri yerine arama niyeti ve içerik odaklı kurgu",
                ],
            },
        ],
        packages: { title: "Paketler ve Fiyatlar", intro: "Aylık yönetim ücretleridir. Reklam bütçesi dahil değildir ve doğrudan platforma ödenir.", ids: ["performans-tek-platform", "performans-iki-platform", "performans-cok-platform"] },
        faq: [
            ["Reklam bütçesi ne kadar olmalı?", "Hedef ülkeye, tedaviye ve rekabete göre değişir. Keşif görüşmesinde anahtar kelime maliyetlerini inceleyip bir test bütçesi öneriyoruz; sonuçlara göre artırıp azaltıyoruz."],
            ["Başvuru sayısı garanti ediyor musunuz?", "Hayır. Reklam sonuçları pazar, bütçe, fiyat ve başvuruya dönüş hızına bağlıdır. Ölçülebilir hedef koyar ve düzenli raporlarız."],
            ["Her sağlık hizmeti için reklam verilebilir mi?", "Hayır. Bazı tedavi ve ürün kategorileri platformlarda kısıtlıdır ve kurallar ülkeye göre değişir. Kampanyayı kurmadan önce hizmetinizin durumunu kontrol ederiz."],
        ],
        related: [BLOG_ADS, ["Google Ads dönüşüm takibi: GTM ve GA4 ile kurulum", "/blog/google-ads-donusum-takibi-gtm-ga4-kurulum"]],
    },
    {
        slug: "mentorluk-paketleri",
        metaTitle: "Sağlık Turizmi Dijital Pazarlama Mentörlüğü",
        metaDesc: "Pazarlamayı kendi ekibiyle yürüten klinikler için sağlık turizmi dijital pazarlama mentörlüğü: strateji seansı, aylık danışmanlık ve ekip eğitimi.",
        h1: "Sağlık Turizmi Mentörlük Paketleri",
        intro: "Pazarlamayı kendi ekibinizle yürütmek istiyor ama yol gösterecek birine ihtiyaç duyuyorsanız mentörlük modeli size göre. Uygulamayı ekibiniz yapar, stratejiyi ve kontrolü birlikte yürütürüz.",
        quick: {
            q: "Sağlık turizmi pazarlama mentörlüğü nedir?",
            a: "Ajansın işi sizin yerinize yapması yerine, klinik ekibinize düzenli seanslarla hedef ülke seçimi, içerik, reklam ve başvuru yönetimi konusunda yön gösterdiği çalışma modelidir. Ekibinde pazarlamacısı olan klinikler için uygundur.",
        },
        sections: [
            {
                h2: "Hangi konularda destek veriyoruz?",
                cards: [
                    ["Pazar seçimi", "Tedaviniz ve kapasiteniz için hangi ülke ve dillerle başlanacağını veriye bakarak belirleriz."],
                    ["Reklam hesabı kontrolü", "Kampanya yapısı, dönüşüm takibi ve bütçe dağılımını birlikte inceleriz."],
                    ["İçerik ve güven", "Hekim profili, tedavi sayfası ve sosyal içeriklerde doğruluk ve mevzuat kontrolü."],
                    ["Başvuru yönetimi", "İlk yanıt süresi, takip mesajları ve danışman ekibinin çalışma düzeni."],
                ],
            },
        ],
        tiers: { title: "Mentörlük Paketleri", intro: "Ekibinizin büyüklüğüne ve ihtiyacına göre kapsamı netleştirip fiyat veriyoruz.", items: TIER_SETS.saglikMentorluk },
        faq: [
            ["Mentörlük mü, ajans hizmeti mi seçmeliyim?", "İçerik ve reklamı uygulayacak bir ekibiniz varsa mentörlük, yoksa uygulamayı bizim yaptığımız hizmet paketleri daha uygundur. İkisi birlikte de ilerleyebilir."],
            ["Seanslar çevrim içi mi?", "Evet, seanslar çevrim içi yapılabilir. Antalya'daki kliniklerle yüz yüze planlama da mümkündür."],
            ["Ekibimizin deneyimi az, uygun mu?", "Evet. Temel kavramlardan başlayıp kontrol listeleriyle ilerliyoruz."],
        ],
        related: [BLOG_SEO, ["Dijital pazarlama bütçesi nasıl belirlenir?", "/blog/dijital-pazarlama-butcesi-nasil-belirlenir"]],
    },
    {
        slug: "dijital-reklam-yonetimi",
        metaTitle: "Sağlık Turizmi Dijital Reklam Yönetimi",
        metaDesc: "Klinikler için Google Ads, Meta ve TikTok reklam yönetimi. Ülke bazlı kampanya, açılış sayfası, başvuru takibi ve sağlık reklam politikalarına uyum.",
        h1: "Sağlık Turizmi Dijital Reklam Yönetimi",
        intro: "Uluslararası hasta talebi için reklam; doğru ülke, doğru dil, güven veren açılış sayfası ve ölçülebilir başvuru demektir. Hepsini tek elden planlıyoruz.",
        quick: {
            q: "Sağlık turizminde hangi reklam kanalları kullanılır?",
            a: "Tedavi arayan kişiye ulaşmak için en sık Google arama reklamları, ilgi oluşturmak için Meta (Facebook ve Instagram) ve görsel video için TikTok veya YouTube kullanılır. Her kanalın sağlık kuralları farklıdır. ChatGPT reklamları ABD dışında sağlık hizmetleri için genel olarak kapalıdır.",
        },
        sections: [
            {
                h2: "Kanalların rolü",
                cards: [
                    ["Google Ads", "Aktif olarak tedavi, fiyat ve klinik arayan kişiler. Ülke, dil ve tedavi bazlı kampanyalar."],
                    ["Meta Ads", "Bilgilendirici video ve görsellerle farkındalık; siteyi ziyaret edenlere kurallar elverdiği ölçüde yeniden iletişim."],
                    ["TikTok ve YouTube", "Hekim anlatımlı kısa videolar ve süreç bilgilendirmesi. Sağlık kısıtları hedef ülkeye göre kontrol edilir."],
                    ["Açılış sayfaları", "Her kampanyaya kendi dilinde, hekim ve süreç bilgisi içeren hızlı sayfa."],
                ],
            },
        ],
        steps: [
            ["Uyum kontrolü", "Tedaviniz ve hedef ülkeniz için hangi platformda neye izin verildiğini çıkarırız."],
            ["Ölçüm", "Form, arama ve WhatsApp dönüşümlerini KVKK'ya uygun şekilde kurarız."],
            ["Test kampanyası", "Sınırlı bütçeyle ülke, kelime ve mesajları deneriz."],
            ["Büyütme", "Nitelikli başvuru getiren kampanyalara bütçe kaydırırız."],
        ],
        faq: [
            ["ChatGPT'de klinik reklamı verebilir miyiz?", "OpenAI'ın reklam politikasına göre ABD dışında sağlık ve tıp reklamları genel olarak yasaktır (Aralık 2026). Yapay zeka aramalarında görünmek için organik çalışma, yani GEO gerekir."],
            ["Öncesi-sonrası görselleri reklamda kullanılabilir mi?", "Sağlık tanıtım yönetmeliği ve platform kuralları bu konuda sınırlar koyar. Güncel metni ve hukuk danışmanınızın görüşünü esas alırız."],
            ["Reklam hesabı kimde kalıyor?", "Hesabın kliniğinize ait olmasını öneririz; biz yönetici erişimiyle çalışırız."],
        ],
        sources: [["OpenAI reklam politikaları", "https://openai.com/policies/ad-policies/"]],
        related: [BLOG_ADS, ["Landing page nedir? Yüksek dönüşümlü sayfa", "/blog/landing-page-nedir-yuksek-donusumlu-acilis-sayfasi"]],
    },
    {
        slug: "seo",
        metaTitle: "Sağlık Turizmi SEO Hizmeti",
        metaDesc: "Klinik ve hastaneler için çok dilli sağlık turizmi SEO'su: tedavi sayfaları, hreflang, E-E-A-T, teknik SEO ve aylık raporlama.",
        h1: "Sağlık Turizmi SEO Hizmeti",
        intro: "Hastanız tedaviyi kendi dilinde arıyor. Tedavi sayfalarınızın o dilde bulunmasını, güven vermesini ve başvuruya dönüşmesini sağlayan SEO çalışması.",
        quick: {
            q: "Sağlık turizmi SEO'su nedir?",
            a: "Kliniğin web sitesinin yurt dışındaki hastaların kendi dillerinde yaptığı tedavi aramalarında görünmesi için yapılan çalışmadır. Çok dilli yapı, tedavi bazlı sayfalar, hekim ve kaynak bilgisi ile teknik SEO birlikte yürütülür; kalıcı sonuç genellikle aylar alır.",
        },
        sections: [
            {
                h2: "Çalışmanın dört ayağı",
                cards: [
                    ["Tedavi sayfaları", "Her tedavi için süreç, uygunluk, iyileşme, riskler ve sık sorular içeren ayrı sayfa."],
                    ["Çok dilli yapı", "Dil başına URL, doğru hreflang ve o pazarın arama kelimeleriyle yazılmış içerik."],
                    ["Güven sinyalleri", "Hekim profilleri, tıbbi inceleme notu, kaynaklar ve yetki belgesi bilgisi."],
                    ["Teknik temel", "Hız, mobil deneyim, indeksleme, yapılandırılmış veri."],
                ],
            },
            {
                h2: "Hastanın araması hangi sayfaya gitmeli?",
                text: "Yurt dışındaki hasta karar vermeden önce birkaç farklı türde arama yapar. Her arama türünü ayrı bir sayfa karşılamalıdır; hepsini tek bir tedaviler sayfasına toplamak hem hastayı hem Google'ı kararsız bırakır.",
                cards: [
                    ["Bilgi araması", "Tedavi nasıl yapılır, iyileşme ne kadar sürer? Bu sorulara kaynaklı ve hekim kontrolünden geçmiş rehber içerik cevap verir."],
                    ["Tedavi ve şehir araması", "Tedaviyi Türkiye'de ya da belirli bir şehirde arayan hasta, süreci ve kliniği anlatan tedavi sayfasına gelmelidir."],
                    ["Klinik ve hekim araması", "Karar aşamasındaki hasta hekim profili, iletişim yolu ve Google İşletme Profili'ndeki bilgilere bakar."],
                    ["Seyahat ve süreç soruları", "Konaklama, transfer ve kontrol randevusu gibi pratik sorular ayrı ve kolay bulunan bir bölümde cevaplanır."],
                ],
            },
        ],
        steps: [
            ["Pazar ve dil seçimi", "Tedavileriniz için hangi ülke ve dilde arama talebi olduğuna ve o dilde yanıt verebilecek ekibinize birlikte bakarız."],
            ["Teknik ve içerik denetimi", "İndeksleme, hız, hreflang ve mevcut tedavi sayfalarını inceler, düzeltmeleri önem sırasına koyarız."],
            ["Tedavi sayfalarının hazırlanması", "Sayfa planını ve metinleri hazırlarız; tıbbi bilgiyi hekiminiz onaylar."],
            ["Ölçüm ve raporlama", "Ülke ve dile göre görünürlüğü, form, telefon ve WhatsApp başvurularını her ay raporlarız."],
        ],
        packages: { title: "SEO Paketleri", intro: "Aylık ücretlerdir. Dil ve tedavi sayısı kapsamı etkiler; görüşmede netleştiririz.", ids: ["seo-baslangic", "seo-profesyonel", "seo-kurumsal"] },
        faq: [
            ["Kaç dilde başlamalıyız?", "Talep ve ekip kapasitesine göre bir ya da iki pazarla başlamak, çok sayıda zayıf çeviriden daha iyi sonuç verir. Başvuruya o dilde yanıt verebilmeniz de gerekir."],
            ["Makine çevirisi kullanabilir miyiz?", "Kontrolsüz makine çevirisi sağlık içeriğinde risklidir. Çeviri insan tarafından kontrol edilmeli ve tıbbi doğruluk onaylanmalıdır."],
            ["Sağlık turizmi SEO'su ne kadar sürede sonuç verir?", "Rekabete, dile ve sitenin geçmişine göre değişir. Teknik düzeltmelerin etkisi genellikle ilk aylarda görülür; rekabetli tedavi aramalarında kalıcı sonuç daha uzun sürer."],
            ["SEO mu, reklam mı ile başlamalıyız?", "Reklam hızlı başvuru getirir ama bütçe durunca durur; SEO daha yavaş ilerler ama kalıcıdır. Bütçeniz uygunsa ikisini birlikte yürütüp SEO sonuç verdikçe reklam payını azaltmak dengeli bir yoldur."],
            ["Birinci sıra garantisi var mı?", "Hayır. Google sıralamasını kimse garanti edemez."],
        ],
        related: [BLOG_SEO, BLOG_HREFLANG, ["Genel SEO ajansı hizmetimiz", "/hizmetler/seo-optimizasyonu"], ["E-E-A-T nedir, nasıl güçlendirilir?", "/blog/eeat-nedir-nasil-guclendirilir"]],
    },
    {
        slug: "geo",
        metaTitle: "Sağlık Turizminde GEO: ChatGPT'de Görünmek",
        metaDesc: "Kliniklerin ChatGPT, Google AI Overviews ve diğer yapay zeka aramalarında kaynak gösterilmesi için GEO çalışması. Ölçüm, içerik ve teknik adımlar.",
        h1: "Sağlık Turizmi İçin GEO (Yapay Zeka Arama Görünürlüğü)",
        intro: "Hastalar artık klinik ve tedavi araştırmasını yapay zeka asistanlarına da soruyor. GEO, kliniğinizin bu yanıtlarda doğru bilgiyle ve kaynak olarak yer alma olasılığını artırır.",
        quick: {
            q: "Klinikler ChatGPT yanıtlarında nasıl görünür?",
            a: "Siteniz yapay zeka aramalarının botlarına açık olmalı, sorulara net yanıt veren ve kaynağı belli içerikler yayınlamalı, klinik bilgileri web genelinde tutarlı olmalıdır. Hiçbir yöntem görünmeyi garanti etmez. ABD dışında sağlık reklamı ChatGPT'de genel olarak yasak olduğu için organik görünürlük daha da önemlidir.",
        },
        sections: [
            {
                h2: "Neler yapıyoruz?",
                bullets: [
                    "OAI-SearchBot gibi arama botlarının robots.txt ve güvenlik duvarında engellenmediğinin kontrolü",
                    "Hasta sorularına kısa ve net yanıtla başlayan tedavi içerikleri",
                    "Hekim, klinik, adres, yetki belgesi bilgisinin site, Google İşletme Profili ve dizinlerde tutarlı olması",
                    "Kaynak gösteren, tarihli ve tıbbi incelemeden geçmiş içerik",
                    "Güvenilir yayın ve sektör sitelerinde klinikten söz edilmesini sağlayacak dijital PR",
                    "Hedef dillerde örnek sorularla düzenli görünürlük kontrolü ve yapay zeka kaynaklı trafiğin ölçümü",
                ],
            },
        ],
        faq: [
            ["GEO, SEO'nun yerine mi geçiyor?", "Hayır. Yapay zeka aramaları büyük ölçüde taranabilir, kaliteli web içeriğine dayanır. GEO, sağlam bir SEO temelinin üzerine kurulur."],
            ["llms.txt dosyası gerekli mi?", "Google, AI Overviews için özel dosya veya işaretleme gerekmediğini belirtiyor. Önceliği erişilebilir ve kaliteli içeriğe veriyoruz."],
            ["Yapay zeka kliniğimiz hakkında yanlış bilgi verirse?", "Yanlışın kaynağını arar, sitedeki ve dış sitelerdeki bilgiyi düzeltiriz. Yanıtın ne zaman değişeceği kontrolümüzde değildir."],
        ],
        related: [["GEO nedir? Yapay zeka aramalarında görünür olmak", "/blog/geo-nedir-yapay-zeka-aramalarinda-gorunur-olmak"], ["Google AI Overviews ve AI Mode", "/blog/google-ai-overviews-ai-mode-seo"]],
    },
    {
        slug: "sosyal-medya-yonetimi",
        metaTitle: "Sağlık Turizmi Sosyal Medya Yönetimi",
        metaDesc: "Klinik ve sağlık turizmi kuruluşları için Instagram, TikTok, YouTube içerik planı, çok dilli paylaşım ve mevzuata uygun sosyal medya yönetimi.",
        h1: "Sağlık Turizmi Sosyal Medya Yönetimi",
        intro: "Hasta, başvurmadan önce sosyal medyanıza bakar. Abartılı vaat yerine hekimi, süreci ve kliniği anlatan düzenli içerikle güven oluşturuyoruz.",
        quick: {
            q: "Klinikler sosyal medyada ne paylaşmalı?",
            a: "Hekim anlatımlı bilgilendirme videoları, tedavi sürecinin adımları, klinik ve ekip tanıtımı, sık sorulan sorular ve yurt dışından gelen hasta için seyahat bilgisi iyi bir temel oluşturur. Talep oluşturma, sonuç vaadi, yönlendirici yorum ve fiyat kampanyası gibi konularda yönetmelik sınırlarına dikkat edilmelidir.",
        },
        sections: [
            {
                h2: "Hizmet kapsamı",
                bullets: [
                    "Aylık içerik takvimi ve çekim planı",
                    "Hedef pazar dillerinde metin ve altyazı",
                    "Reels, TikTok ve YouTube Shorts için kurgu planı",
                    "Yorum ve mesajların başvuru ekibine aktarım süreci",
                    "Hasta görseli ve beyanı için açık rıza ve mevzuat kontrol listesi",
                ],
            },
        ],
        faq: [
            ["Ayda kaç paylaşım gerekli?", "Sürdürülebilirlik sayıdan önemlidir. Ekibinizin çekim kapasitesine göre haftada 2-4 içerikle başlamak makuldür."],
            ["Hasta yorum videosu paylaşabilir miyiz?", "Sağlık tanıtım yönetmeliği hasta memnuniyeti ve görsel paylaşımına sınırlar getirir. Güncel metne ve hukuk görüşüne göre karar verilmelidir."],
            ["Mesajları siz mi yanıtlıyorsunuz?", "Tıbbi soruları klinik ekibi yanıtlamalıdır. Biz karşılama, yönlendirme ve takip akışını kurarız."],
        ],
        related: [["Sosyal medya içerik takvimi nasıl oluşturulur?", "/blog/sosyal-medya-icerik-takvimi-olusturma"], BLOG_ADS],
    },
    {
        slug: "kurumsal-web-sitesi-tasarimi",
        metaTitle: "Klinik ve Sağlık Turizmi Web Sitesi Tasarımı",
        metaDesc: "Sağlık turizmi için çok dilli, hızlı, mobil uyumlu ve SEO'ya hazır kurumsal web sitesi tasarımı. Tedavi sayfaları, başvuru formu, KVKK uyumlu ölçüm.",
        h1: "Sağlık Turizmi Kurumsal Web Sitesi Tasarımı",
        intro: "Reklam ve SEO'nun sonucu, hastanın indiği sayfada belli olur. Çok dilli, hızlı, güven veren ve başvuruyu kolaylaştıran klinik siteleri tasarlıyoruz.",
        quick: {
            q: "Sağlık turizmi web sitesinde neler olmalı?",
            a: "Dil başına ayrı sayfalar, tedavi bazlı ayrıntılı içerik, hekim profilleri, yetki belgesi ve iletişim bilgisi, kolay başvuru formu ile WhatsApp bağlantısı, KVKK metinleri ve dönüşüm takibi temel gerekliliklerdir.",
        },
        sections: [
            {
                h2: "Teslim ettiklerimiz",
                cards: [
                    ["SEO'ya hazır yapı", "Temiz URL, hreflang, yapılandırılmış veri, sitemap ve hızlı sayfalar."],
                    ["Başvuru akışı", "Kısa form, WhatsApp ve arama butonları; dönüşümlerin ölçülmesi."],
                    ["Güven alanları", "Hekim, klinik, süreç, konaklama ve ulaşım bilgisi için hazır şablonlar."],
                    ["Yönetilebilirlik", "Ekibinizin içerik ekleyebileceği yönetim paneli ve kısa eğitim."],
                ],
            },
        ],
        steps: [
            ["İçerik mimarisi", "Tedavi, ülke ve dil planını çıkarırız."],
            ["Tasarım", "Mobil öncelikli tasarımı onayınıza sunarız."],
            ["Geliştirme ve içerik", "Siteyi kurar, metinleri yerleştirir, ölçümü bağlarız."],
            ["Yayın", "Yönlendirmeleri ve indekslemeyi kontrol ederek yayına alırız."],
        ],
        faq: [
            ["Mevcut sitemizin sıralaması kaybolur mu?", "Yenilemede URL eşlemesi ve 301 yönlendirmeleri doğru yapılırsa risk azalır. Geçici dalgalanma yine de olabilir."],
            ["Teslim süresi ne kadar?", "Dil ve sayfa sayısına, içeriğin hazır olma durumuna bağlıdır. Kapsam görüşmesinde takvim veririz."],
            ["Fiyat neye göre belirlenir?", "Sayfa ve dil sayısı, özel özellikler ve içerik üretimi ihtiyacına göre teklif hazırlarız."],
        ],
        related: [BLOG_HREFLANG, ["Site hızı nasıl artırılır?", "/blog/site-hizi-optimizasyonu-pratik-rehber"]],
    },
];
