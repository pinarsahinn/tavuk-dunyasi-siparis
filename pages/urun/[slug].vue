<!-- SAYFA: Ürün detay (/urun/the-tavuk)  ·  Render: SSR  ·  Dinamik rota
     Galeri, varyant seçimi, adet, sepete ekle, favori; altta "Benzer Ürünler" ve "Değerlendirmeler" sekmeleri. -->
<script setup lang="ts">
const route = useRoute();
const slug = String(route.params.slug);
const { urun, benzerUrunler } = useProducts();
const catalog = useCatalogStore();
const favoriler = useFavoritesStore();
const { sepeteEkle } = useCart();

const { data, error } = await urun(slug);
if (error.value || !data.value) throw createError({ statusCode: 404, message: "Ürün bulunamadı", fatal: true });
const u = computed(() => data.value!.data);
const { data: benzer, pending: benzerYukleniyor } = await benzerUrunler(slug);

const kategori = computed(() => catalog.categories.find(k => k.id === u.value.categoryId));
const marka = computed(() => catalog.brands.find(b => b.id === u.value.brandId));
const varyantId = ref(u.value.variants[0]?.id ?? "");
const secilen = computed(() => u.value.variants.find(v => v.id === varyantId.value) ?? null);
const adet = ref(1);
const birimFiyat = computed(() => u.value.price + (secilen.value?.extraPrice ?? 0));
// Gerçek sitedeki gibi butonda adet ve toplam tutar yazar
const butonYazisi = computed(() => `Siparişe ${adet.value} Adet ekle ${(birimFiyat.value * adet.value).toFixed(2)} TL`);
const etiket = computed(() => (u.value.isNew ? "yeni" : u.value.isPopular ? "popüler" : ""));
const sekme = ref<"benzer" | "yorum">("benzer");

useSayfaSeo(() => u.value.name, () => u.value.description, () => u.value.images[0] ?? "");
</script>

<template>
  <div class="urun-detay">
    <div class="ust">
      <div class="sol">
        <Breadcrumb :items="[{ ad: kategori?.name ?? 'Ürünler', link: kategori ? `/kategori/${kategori.slug}` : undefined }, { ad: u.name }]" />
        <ProductGallery :gorseller="u.images" :ad="u.name" :etiket="etiket">
          <ClientOnly>
            <AppIconButton :etiket="favoriler.favoriMi(u.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'" :aktif="favoriler.favoriMi(u.id)" @click="favoriler.degistir(u.id)">
              <AppIcon :name="favoriler.favoriMi(u.id) ? 'kalp-dolu' : 'kalp'" />
            </AppIconButton>
          </ClientOnly>
        </ProductGallery>
        <div class="yazi">
          <p class="aciklama">{{ u.description }}</p>
          <div class="puan">
            <AppRating :value="u.rating" />
            <span>{{ u.rating }} · {{ u.reviewCount }} değerlendirme · {{ u.calories }} kcal</span>
            <NuxtLink v-if="marka" :to="`/marka/${marka.slug}`"><AppTag>{{ marka.name }}</AppTag></NuxtLink>
          </div>
        </div>
      </div>

      <div class="bilgi">
        <h1>{{ u.name }}</h1>
        <ProductPrice class="fiyat" :fiyat="birimFiyat" :eski-fiyat="u.oldPrice ? u.oldPrice + (secilen?.extraPrice ?? 0) : null" boyut="buyuk" />
        <VariantSelector v-if="u.variants.length" v-model="varyantId" class="secenekler" :varyantlar="u.variants" />
        <div class="satin-al">
          <QuantitySelector v-model="adet" class="adet-secici" />
          <AppButton size="buyuk" class="ekle" @click="sepeteEkle(u, secilen, adet)">{{ butonYazisi }}</AppButton>
        </div>
      </div>
    </div>

    <div class="alt">
      <div class="sekmeler" role="tablist">
        <button type="button" role="tab" :aria-selected="sekme === 'benzer'" @click="sekme = 'benzer'">Benzer Ürünler</button>
        <button type="button" role="tab" :aria-selected="sekme === 'yorum'" @click="sekme = 'yorum'">Değerlendirmeler</button>
      </div>
      <section v-show="sekme === 'benzer'" class="benzer" aria-label="Benzer ürünler">
        <ProductGrid :urunler="benzer?.data ?? []" :yukleniyor="benzerYukleniyor" :iskelet-sayisi="4" />
      </section>
      <div v-show="sekme === 'yorum'" class="yorum-alani">
        <ClientOnly>
          <ReviewSection :urun="u" />
          <template #fallback><div class="yorum-yer"><AppSpinner /></div></template>
        </ClientOnly>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Ölçüler gerçek sitedeki ürün sayfasından: üstte beyaz iki sütun, altta açık gri sekmeli alan.
   Yazı tipimiz daha geniş olduğu için başlık 60px yerine 54px. */
.ust { background: var(--yuzey); padding: 0 24px 64px; display: grid; grid-template-columns: minmax(0, 680fr) minmax(0, 694fr); gap: 48px; }
.yazi { margin-top: 32px; display: grid; gap: 10px; }
.aciklama { margin: 0; font-family: var(--font-baslik); font-weight: 700; font-size: 20px; line-height: 28px; color: var(--yazi); }
.puan { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; color: var(--yazi-soluk); font-size: 14px; }
.bilgi { padding-top: 80px; }
h1 { font-size: 54px; line-height: 90px; }
.fiyat { min-height: 50px; }
.fiyat :deep(*) { line-height: 50px; }
.secenekler { margin-top: 24px; }
.satin-al { display: flex; align-items: center; gap: 32px; margin-top: 63px; }
.secenekler + .satin-al { margin-top: 32px; }
.ekle { flex: 1; min-width: 0; height: 64px; font-size: 20px; padding: 0 16px; }
/* Adet seçici: gerçek sitede iki ayrı yuvarlak buton, ortada büyük sayı */
.adet-secici { flex-shrink: 0; height: 38px; border: 0; gap: 10px; }
.adet-secici :deep(button) { width: 35px; height: 35px; border: 1px solid var(--cizgi-dugme); border-radius: 50%; color: var(--yazi); }
.adet-secici :deep(.sayi) { min-width: 30px; font-size: 28px; }

.alt { background: var(--zemin-2); padding: 48px 24px 64px; }
.sekmeler { display: flex; justify-content: center; gap: 32px; margin-bottom: 46px; }
.sekmeler button { border: 0; background: none; padding: 0 0 9px; font-family: var(--font-baslik); font-weight: 700; font-size: 20px; line-height: 28px; color: var(--yazi-pasif); }
.sekmeler button[aria-selected="true"] { color: var(--yazi); }
/* Gerçek sitedeki gibi tek sıra; sığmayan kartlar yana kaydırılır */
.benzer :deep(.urun-izgarasi) { flex-wrap: nowrap; justify-content: safe center; overflow-x: auto; padding: 12px 8px; scroll-snap-type: x proximity; }
.benzer :deep(.kart) { flex: 0 0 422px; max-width: 86%; scroll-snap-align: center; }
.yorum-alani { max-width: 1380px; margin: 0 auto; }
.yorum-yer { padding: 40px; display: grid; place-items: center; }

@media (max-width: 1300px) {
  .ust { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .bilgi { padding-top: 0; }
}
@media (max-width: 700px) {
  h1 { font-size: 36px; line-height: 65px; }
  .sekmeler button { font-size: 18px; }
}
/* Telefon: satın alma çubuğu ekranın altına sabitlenir */
@media (max-width: 480px) {
  .satin-al { position: fixed; left: 0; right: 0; bottom: 0; z-index: 40; margin: 0 !important; padding: 16px 12px; gap: 14px; background: var(--yuzey); box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.08); }
  .ekle { font-size: 18px; padding: 0 8px; }
  .adet-secici { gap: 3px; }
  .adet-secici :deep(button) { width: 28px; height: 28px; }
  .adet-secici :deep(.sayi) { min-width: 22px; font-size: 23px; }
  :global(body:has(.urun-detay)) { padding-bottom: 96px; }
}
</style>
