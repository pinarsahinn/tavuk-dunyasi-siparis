// =========================================================
// useSayfaSeo — sayfa başlığı, açıklama ve Open Graph etiketleri
// Kullanım: useSayfaSeo("Sepetim", "Sepetinizdeki ürünler")
// =========================================================
export function useSayfaSeo(baslik: MaybeRefOrGetter<string>, aciklama: MaybeRefOrGetter<string>, gorsel?: MaybeRefOrGetter<string>) {
  useSeoMeta({
    title: baslik,
    description: aciklama,
    ogTitle: () => `${toValue(baslik)} | Tavuk Dünyası Online Sipariş`,
    ogDescription: aciklama,
    ogImage: () => toValue(gorsel) ?? "/img/bannerlar/banner-1.svg",
    ogType: "website",
    twitterCard: "summary_large_image"
  });
}
