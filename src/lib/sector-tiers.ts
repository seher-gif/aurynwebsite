/** Fiyatı kapsam görüşmesinden sonra belirlenen paketler. ?paket=<id> ile iletişim formu doldurulur. */

export type Tier = { id: string; group: string; name: string; audience: string; features: string[] };

function tiers(group: string, list: [id: string, name: string, audience: string, features: string[]][]): Tier[] {
    return list.map(([id, name, audience, features]) => ({ id, group, name, audience, features }));
}

export const TIER_SETS = {
    saglikMentorluk: tiers("Sağlık Turizmi Mentörlük Paketleri", [
        ["saglik-mentorluk-seans", "Strateji Seansı", "Yönünü netleştirmek isteyen klinikler için", ["Mevcut site, reklam hesabı ve talep sürecinin ön incelemesi", "90 dakikalık çevrim içi seans", "Öncelikli yapılacaklar listesi"]],
        ["saglik-mentorluk-aylik", "Aylık Mentörlük", "Pazarlamayı kendi ekibiyle yürütenler için", ["Ayda 2 çalışma seansı", "Kampanya, içerik ve rapor kontrolü", "Hedef ülke ve bütçe planı desteği"]],
        ["saglik-mentorluk-ekip", "Ekip Eğitimi", "Pazarlama ve hasta danışmanı ekipleri için", ["Uygulamalı eğitim programı", "Talep karşılama ve takip süreci tasarımı", "Mevzuat ve platform politikaları için kontrol listeleri"]],
    ]),
    eticaretMentorluk: tiers("E-ticaret Mentörlük Paketleri", [
        ["eticaret-mentorluk-seans", "Strateji Seansı", "Nereden başlayacağını netleştirmek isteyenler için", ["Mağaza, site ve reklam hesabının ön incelemesi", "90 dakikalık çevrim içi seans", "Öncelikli yapılacaklar listesi"]],
        ["eticaret-mentorluk-aylik", "Aylık Mentörlük", "Satışı kendi ekibiyle yönetenler için", ["Ayda 2 çalışma seansı", "Ciro, kârlılık ve reklam raporu kontrolü", "Kampanya takvimi ve bütçe planı desteği"]],
        ["eticaret-mentorluk-ekip", "Ekip Eğitimi", "Büyüyen e-ticaret ekipleri için", ["Pazaryeri, reklam ve ölçüm eğitimi", "Görev paylaşımı ve haftalık çalışma düzeni", "Ekibe özel kontrol listeleri"]],
    ]),
    ciro: tiers("Ciro Odaklı Paketler", [
        ["ciro-pazaryeri", "Pazaryeri Ciro Ortaklığı", "Trendyol veya Hepsiburada'da satışı olan markalar için", ["Sabit yönetim ücreti ve ciroya bağlı başarı payı", "Listeleme, kampanya ve reklam yönetimi", "İade ve iptal düşülmüş net ciro üzerinden hesaplama"]],
        ["ciro-site", "E-ticaret Sitesi Ciro Ortaklığı", "Kendi sitesinden satış yapan markalar için", ["Sabit yönetim ücreti ve ciroya bağlı başarı payı", "Reklam, SEO ve dönüşüm iyileştirme", "Ölçülen kanallar ve net ciro tanımının sözleşmede yazılması"]],
        ["ciro-butunlesik", "Bütünleşik Büyüme", "Hem sitede hem pazaryerinde satanlar için", ["Kanal bazında hedef ve başarı payı", "Stok, fiyat ve kampanya takvimi koordinasyonu", "Tek rapor ve aylık değerlendirme toplantısı"]],
    ]),
    kurulum: tiers("E-ticaret Kurulum Paketleri", [
        ["kurulum-pazaryeri", "Pazaryeri Mağaza Kurulumu", "Trendyol ve Hepsiburada'ya yeni girenler için", ["Başvuru evrak kontrol listesi ve mağaza açılış desteği", "Kategori, komisyon ve fiyatlama hesabı", "İlk ürün listelemeleri ve kargo ayarları"]],
        ["kurulum-olcum", "Ölçüm ve Reklam Altyapısı", "Sitesi olup satışı ölçemeyenler için", ["GA4 e-ticaret etkinlikleri ve dönüşüm takibi", "Google Merchant Center ve ürün feed'i", "Meta Pixel, Conversions API ve ürün kataloğu"]],
        ["kurulum-tam", "Tam Kurulum", "Sıfırdan satışa başlayanlar için", ["Site altyapısı, ödeme ve kargo kurulumu", "Pazaryeri mağazaları", "Ölçüm, katalog ve ilk reklam kampanyaları"]],
    ]),
    site: tiers("E-ticaret Sitesi Paketleri", [
        ["site-baslangic", "Başlangıç Mağaza", "Az ürünle hızlı başlamak isteyenler için", ["Hazır altyapı ve tema ile kurulum", "Ödeme, kargo ve yasal metin alanları", "Temel SEO ayarları ve ölçüm"]],
        ["site-buyume", "Büyüme Mağazası", "Kataloğu ve reklam bütçesi büyüyen markalar için", ["Markaya özel tema tasarımı", "Kategori yapısı, filtreler ve ürün sayfası şablonları", "Pazaryeri, ERP veya muhasebe entegrasyonu planı"]],
        ["site-ozel", "Özel Geliştirme", "Çok dilli, B2B veya özel iş akışı olanlar için", ["İhtiyaca özel geliştirme", "Çoklu dil ve para birimi", "Özel entegrasyonlar ve performans optimizasyonu"]],
    ]),
};

export function getTier(id: string | null): Tier | undefined {
    if (!id) return undefined;
    return Object.values(TIER_SETS).flat().find((t) => t.id === id);
}
