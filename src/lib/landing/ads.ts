import type { LandingContent } from "@/lib/landing/types";

/** Platform kuralları sık değişir: rakam ve kurallar Aralık 2026'da resmi sayfalardan kontrol edildi. */

export const CHATGPT_ADS: LandingContent = {
    slug: "chatgpt-reklamlari",
    metaTitle: "ChatGPT Reklamları: Türkiye'de Nasıl Verilir?",
    metaDesc: "ChatGPT reklamı nasıl verilir? Türkiye'den reklam hesabı, kimler görür, CPM ve CPC modelleri, minimum bütçe, yasaklı sektörler ve yönetim hizmeti.",
    h1: "ChatGPT Reklamları ve Reklam Yönetimi",
    intro: "İnsanlar ürün ve hizmet araştırmasını sohbet ederek yapıyor. ChatGPT reklamları, markanızı bu anda yanıtın yanında gösterme imkanı veriyor. Hesap kurulumundan ölçüme kadar yönetiyoruz.",
    quick: {
        q: "Türkiye'den ChatGPT'ye reklam verilebilir mi?",
        a: "Evet. OpenAI'ın ülke listesinde Türkiye, self servis Ads Manager için kullanılabilir olarak görünüyor (Aralık 2026). Reklamı veren ve faturalandırılan tüzel kişiliğin listedeki bir ülkede kayıtlı olması gerekir; bazı yeni hesaplar başlangıçta yalnızca kendi ülkesinde reklam gösterebilir.",
    },
    sections: [
        {
            h2: "ChatGPT reklamlarını kimler görür?",
            bullets: [
                "Reklamlar Free ve Go planlarındaki kullanıcılara gösterilebilir.",
                "Plus, Pro, Business, Enterprise ve Edu hesaplarında reklam yoktur.",
                "18 yaş altı olarak belirlenen hesaplarda ve geçici sohbetlerde reklam gösterilmez.",
                "OpenAI'a göre reklamlar ChatGPT'nin yanıtlarını etkilemez; ayrı bir sistemde çalışır.",
            ],
        },
        {
            h2: "Reklam hangi sohbette çıkar?",
            text: "Seçim anahtar kelime ihalesinden farklı işler: sohbetin bağlamı, reklam metni ve açılış sayfanız, sizin verdiğiniz bağlam ipuçları ve kişiselleştirme açıksa bazı kullanım sinyalleri birlikte değerlendirilir. Bu yüzden hangi soruya yanıt olduğunuzu net anlatan metin ve sayfa belirleyicidir.",
        },
        {
            h2: "Hangi sektörlerde kısıt var?",
            bullets: [
                "ABD dışında sağlık ve tıp reklamları genel olarak yasaktır; sağlık turizmi klinikleri için bu kanal şu an uygun görünmüyor.",
                "Finans ve hukuk hizmetleri ABD dışında yasak ya da OpenAI onayına bağlıdır.",
                "Alkol, tütün, kumar, siyasi reklam, yetişkin içerik ve keyif verici maddeler yasaktır.",
            ],
        },
    ],
    table: {
        h2: "Satın alma modelleri",
        head: ["Model", "Ne için ödersiniz", "Ne zaman uygun"],
        rows: [
            ["Gösterim (CPM)", "Bin gösterim", "Bilinirlik"],
            ["Tıklama (CPC)", "Siteye tıklama", "Trafik ve test"],
            ["Dönüşüm (oCPC / oCPM)", "Dönüşüme göre optimize edilen teslimat", "Dönüşüm takibi kurulmuş hesaplar"],
        ],
        note: "Minimum günlük bütçe faturalandırma para birimine göre değişir (örneğin USD için 25, EUR için 15). Güncel tutarı hesabınızda kontrol ediyoruz.",
    },
    steps: [
        ["Uygunluk kontrolü", "Sektörünüz, ülkeniz ve sayfanız politikaya uygun mu bakarız."],
        ["Hesap ve doğrulama", "Ads Manager hesabı ve işletme doğrulaması."],
        ["Ölçüm", "Dönüşüm takibi ve UTM yapısı."],
        ["Kampanya", "Soru senaryolarına göre bağlam ipuçları, metinler ve açılış sayfaları."],
        ["Test ve karar", "Sonucu Google ve Meta ile aynı ölçütle karşılaştırırız."],
    ],
    faq: [
        ["ChatGPT reklamı Google Ads'in yerini alır mı?", "Şimdilik hayır. Yeni bir kanal olduğu için sınırlı test bütçesiyle denemenizi, ana bütçeyi kanıtlanmış kanallarda tutmanızı öneririz."],
        ["Reklam vermeden ChatGPT yanıtında çıkabilir miyim?", "Evet, bu organik görünürlüktür ve GEO çalışmasının konusudur. Reklam ödemesi organik yanıtı etkilemez."],
        ["Türkiye'deki kullanıcılar reklamı görüyor mu?", "OpenAI yardım sayfası reklamların belirli bölgelerde gösterildiğini söylüyor. Kampanya öncesinde hedeflenebilir ülkeleri hesap panelinden doğrularız."],
        ["Yönetim ücreti ne kadar?", "ChatGPT reklam yönetimini performans pazarlama paketlerindeki platformlardan biri olarak ele alabiliriz; kapsamı görüşmede netleştiririz."],
    ],
    sources: [
        ["OpenAI: Ads Manager ülke kullanılabilirliği", "https://help.openai.com/articles/20001245"],
        ["OpenAI: ChatGPT'de reklamlar", "https://help.openai.com/en/articles/20001047-ads-in-chatgpt"],
        ["OpenAI: Kampanya ve teklif modelleri", "https://help.openai.com/articles/20001210"],
        ["OpenAI: Reklam politikaları", "https://openai.com/policies/ad-policies/"],
    ],
    related: [["E-ticaret için GEO", "/e-ticaret/geo"], ["Sağlık turizmi için GEO", "/saglik-turizmi/geo"], ["GEO nedir?", "/blog/geo-nedir-yapay-zeka-aramalarinda-gorunur-olmak"], ["Performans pazarlama paketleri", "/hizmet-paketleri"]],
};

export const TIKTOK_ADS: LandingContent = {
    slug: "tiktok-reklamlari",
    metaTitle: "TikTok Reklamları ve TikTok Ads Yönetimi",
    metaDesc: "TikTok reklamı nasıl verilir? Reklam türleri, Spark Ads, minimum bütçe, TikTok Pixel ile ölçüm ve e-ticaret için TikTok Ads yönetimi.",
    h1: "TikTok Reklamları ve TikTok Ads Yönetimi",
    intro: "TikTok'ta reklam, reklam gibi görünmeyen kısa videoyla çalışır. Kreatif senaryodan hedeflemeye ve satış ölçümüne kadar yönetiyoruz.",
    quick: {
        q: "TikTok reklamı vermek için minimum bütçe ne kadar?",
        a: "TikTok Ads Manager'ın yayınladığı eşikler günlük bütçede kampanya düzeyinde 50 USD, reklam grubu düzeyinde 20 USD'nin üzerindedir (Aralık 2026). Sağlıklı bir test için bütçe, hedef dönüşüm maliyetinize göre planlanmalıdır.",
    },
    sections: [
        {
            h2: "Hangi reklam türleri kullanılır?",
            cards: [
                ["In-Feed reklamlar", "Sizin İçin akışında görünen video reklamlar. Trafik ve satışın temel formatı."],
                ["Spark Ads", "Kendi hesabınızdaki ya da izin veren bir üreticinin organik videosunu reklam olarak yayınlama."],
                ["Smart+ kampanyaları", "Hedefleme, teklif ve kreatif seçiminde otomasyonu artıran kampanya yapısı."],
                ["Potansiyel müşteri formu", "Uygulamadan çıkmadan bilgi bırakma; hizmet işletmeleri için."],
            ],
        },
        {
            h2: "İyi sonuç için neye dikkat ediyoruz?",
            bullets: [
                "İlk saniyelerde ürünü veya sorunu gösteren dikey video",
                "Aynı anda birkaç farklı kanca ve anlatım testi, yorulan kreatifin yenilenmesi",
                "TikTok Pixel ve Events API ile dönüşüm ölçümü",
                "Ücretsiz kullanım hakkı olan müzik ve izinli üretici içeriği",
                "Sağlık, finans gibi kısıtlı kategorilerde hedef ülkeye göre politika kontrolü",
            ],
        },
    ],
    steps: [
        ["Hazırlık", "Hesap, piksel ve ürün kataloğu."],
        ["Kreatif planı", "Senaryolar, çekim listesi ve üretici iş birliği."],
        ["Test", "Sınırlı bütçeyle videoları ve kitleleri deneriz."],
        ["Ölçekleme", "Hedef maliyeti tutturan reklamların bütçesini kademeli artırırız."],
    ],
    faq: [
        ["TikTok sadece genç kitle için mi?", "Hayır, kullanıcı yaşı geniş bir aralığa yayılıyor. Kitlenizin orada olup olmadığını küçük bir testle görmek en güvenli yoldur."],
        ["Videom yoksa reklam verebilir miyim?", "Görselden video üretilebilir ama telefonla çekilmiş gerçek kullanım videoları çoğu zaman daha iyi karşılık bulur."],
        ["TikTok Shop reklamı yapıyor musunuz?", "GMV Max gibi TikTok Shop'a bağlı kampanyalar yalnızca TikTok Shop'un açık olduğu pazarlarda kullanılabilir. Hedef pazarınıza göre kontrol ederiz."],
    ],
    sources: [["TikTok Ads Manager: Bütçe ve minimum tutarlar", "https://ads.tiktok.com/help/article/budget"]],
    related: [["TikTok Spark Ads nedir?", "/blog/tiktok-spark-ads-nedir-nasil-kullanilir"], ["E-ticaret sosyal medya yönetimi", "/e-ticaret/sosyal-medya-yonetimi"], ["Performans pazarlama paketleri", "/hizmet-paketleri"]],
};
