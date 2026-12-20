<!-- SAYFA: Ürün detay (/urun/the-tavuk)  ·  Render: SSR  ·  Dinamik rota
     Galeri, varyant seçimi, adet, sepete ekle, favori, yorumlar, benzer ürünler. -->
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

useSayfaSeo(() => u.value.name, () => u.value.description, () => u.value.images[0] ?? "");
</script>

<template>
  <div class="kapsayici">
    <Breadcrumb :items="[{ ad: kategori?.name ?? 'Ürünler', link: kategori ? `/kategori/${kategori.slug}` : undefined }, { ad: u.name }]" />
    <div class="detay">
      <ProductGallery :gorseller="u.images" :ad="u.name" />
      <div class="bilgi">
        <div class="etiketler">
          <AppTag v-if="u.isNew" tur="yeni">yeni</AppTag>
          <AppTag v-if="u.isPopular" tur="populer">popüler</AppTag>
          <NuxtLink v-if="marka" :to="`/marka/${marka.slug}`"><AppTag>{{ marka.name }}</AppTag></NuxtLink>
        </div>
        <h1>{{ u.name }}</h1>
        <div class="puan"><AppRating :value="u.rating" /> <span>{{ u.rating }} · {{ u.reviewCount }} değerlendirme</span></div>
        <p class="aciklama">{{ u.description }}</p>
        <p class="kalori">{{ u.calories }} kcal</p>
        <ProductPrice :fiyat="birimFiyat" :eski-fiyat="u.oldPrice ? u.oldPrice + (secilen?.extraPrice ?? 0) : null" boyut="buyuk" />
        <VariantSelector v-if="u.variants.length" v-model="varyantId" :varyantlar="u.variants" />
        <div class="satin-al">
          <QuantitySelector v-model="adet" />
          <AppButton size="buyuk" class="ekle" @click="sepeteEkle(u, secilen, adet)">Sepete Ekle <AppIcon name="arti" /></AppButton>
          <ClientOnly>
            <AppIconButton :etiket="favoriler.favoriMi(u.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'" :aktif="favoriler.favoriMi(u.id)" @click="favoriler.degistir(u.id)">
              <AppIcon :name="favoriler.favoriMi(u.id) ? 'kalp-dolu' : 'kalp'" />
            </AppIconButton>
          </ClientOnly>
        </div>
      </div>
    </div>

    <ClientOnly>
      <ReviewSection :urun="u" />
      <template #fallback><div class="yorum-yer"><AppSpinner /></div></template>
    </ClientOnly>

    <section class="benzer">
      <h2>Bunları da beğenebilirsin</h2>
      <ProductGrid :urunler="benzer?.data ?? []" :yukleniyor="benzerYukleniyor" :iskelet-sayisi="4" />
    </section>
  </div>
</template>

<style scoped>
.detay { display: grid; grid-template-columns: 1.1fr 1fr; gap: 40px; margin-top: 18px; }
.bilgi { display: flex; flex-direction: column; gap: 14px; }
.etiketler { display: flex; gap: 8px; flex-wrap: wrap; }
h1 { font-size: 42px; line-height: 1.05; }
.puan { display: flex; align-items: center; gap: 8px; color: var(--yazi-soluk); font-size: 14px; }
.aciklama { margin: 0; color: var(--bordo); font-size: 17px; }
.kalori { margin: 0; font-size: 13px; color: var(--yazi-soluk); }
.satin-al { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.ekle { flex: 1; min-width: 200px; }
.yorum-yer { padding: 40px; display: grid; place-items: center; }
.benzer { margin-top: 40px; }
.benzer h2 { font-size: 28px; margin-bottom: 16px; }
@media (max-width: 1024px) { .detay { grid-template-columns: 1fr; gap: 24px; } h1 { font-size: 34px; } }
</style>
