<!-- SAYFA: Kategori listeleme (/kategori/tavuklar)  ·  Render: SSR  ·  Dinamik rota
     Filtre (marka, fiyat), sıralama ve sayfalama. Seçimler adres çubuğunda tutulur. -->
<script setup lang="ts">
const route = useRoute();
const slug = computed(() => String(route.params.slug));
const { kategori, urunListesi } = useProducts();
const { hataMetni } = useApi();
const ui = useUiStore();

const { data: kat, error: katHata } = await kategori(slug.value);
if (katHata.value) throw createError({ statusCode: 404, message: "Kategori bulunamadı", fatal: true });

const { sira, sayfa, filtre, sorgu } = useListeFiltresi(computed(() => ({ category: slug.value })));
const { data, pending, error, refresh } = await urunListesi(sorgu, `kategori-urunleri-${slug.value}`);

useSayfaSeo(() => kat.value?.data.name ?? "Kategori", () => kat.value?.data.description ?? "", () => kat.value?.data.image ?? "");
</script>

<template>
  <div>
  <!-- Üst beyaz alan: başlık + kategori şeridi (gerçek sitedeki gibi) -->
  <div class="ust-alan">
  <div class="kapsayici">
    <Breadcrumb :items="[{ ad: kat?.data.name ?? '' }]" />
    <div class="baslik-satiri">
      <div>
        <h1 class="sayfa-basligi">{{ kat?.data.name }}</h1>
        <p class="aciklama">{{ kat?.data.description }}</p>
      </div>
      <div class="araclar">
        <AppButton variant="cizgili" size="kucuk" class="mobil-filtre" @click="ui.drawerAc('filtre')"><AppIcon name="filtre" :size="18" /> Filtrele</AppButton>
        <SortSelect v-model="sira" />
      </div>
    </div>
  </div>
    <CategoryBar />
  </div>
  <div class="kapsayici">
    <div class="duzen">
      <aside class="masaustu-filtre"><FilterSidebar v-model="filtre" /></aside>
      <div>
        <p v-if="data" class="sonuc">{{ data.meta.total }} ürün</p>
        <ProductGrid :urunler="data?.data ?? []" :yukleniyor="pending" :hata="error ? hataMetni(error) : ''" @tekrar="refresh()" />
        <PaginationBar v-if="data" v-model="sayfa" :toplam-sayfa="data.meta.totalPages" />
      </div>
    </div>
    <ClientOnly>
      <DrawerShell :acik="ui.drawer === 'filtre'" baslik="Filtrele" taraf="sol" @kapat="ui.drawerKapat()">
        <div class="cekmece-ic"><FilterSidebar v-model="filtre" /></div>
        <template #alt><AppButton block @click="ui.drawerKapat()">Sonuçları göster ({{ data?.meta.total ?? 0 }})</AppButton></template>
      </DrawerShell>
    </ClientOnly>
  </div>
  </div>
</template>

<style scoped>
.ust-alan { background: var(--kart); padding-top: 4px; margin-bottom: 26px; }
.baslik-satiri { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; }
.sayfa-basligi { margin-bottom: 4px; }
.aciklama { margin: 0 0 6px; color: var(--yazi-soluk); }
.araclar { display: flex; gap: 10px; align-items: center; margin-bottom: 6px; max-width: 100%; }
.duzen { display: grid; grid-template-columns: 240px 1fr; gap: 26px; align-items: start; }
.masaustu-filtre { background: var(--kart); border-radius: var(--yaricap); padding: 20px; position: sticky; top: 96px; }
.sonuc { margin: 0 0 12px; color: var(--yazi-soluk); font-size: 14px; }
.mobil-filtre { display: none; }
.cekmece-ic { padding: 18px 0; }
@media (max-width: 1024px) {
  .duzen { grid-template-columns: 1fr; }
  .masaustu-filtre { display: none; }
  .mobil-filtre { display: inline-flex; }
}
@media (max-width: 640px) { .araclar { width: 100%; } }
</style>
