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
    <!-- Üst beyaz alan: yol, başlık, kategori şeridi (gerçek sitedeki gibi) -->
    <div class="ust-alan">
      <div class="kapsayici">
        <Breadcrumb :items="[{ ad: kat?.data.name ?? '' }]" />
        <div class="baslik-satiri">
          <h1 class="sayfa-basligi">{{ kat?.data.name }}</h1>
          <!-- Gerçek sitede yok; hocanın istediği filtre/sıralama bu butondaki çekmecede -->
          <AppButton variant="cizgili" size="kucuk" @click="ui.drawerAc('filtre')"><AppIcon name="filtre" :size="18" /> Filtrele / Sırala</AppButton>
        </div>
      </div>
      <CategoryBar />
    </div>
    <div class="urun-alani urunler">
      <ProductGrid :urunler="data?.data ?? []" :yukleniyor="pending" :hata="error ? hataMetni(error) : ''" @tekrar="refresh()" />
      <PaginationBar v-if="data" v-model="sayfa" :toplam-sayfa="data.meta.totalPages" />
      <ClientOnly>
        <DrawerShell :acik="ui.drawer === 'filtre'" baslik="Filtrele ve sırala" taraf="sag" @kapat="ui.drawerKapat()">
          <div class="cekmece-ic">
            <SortSelect v-model="sira" />
            <FilterSidebar v-model="filtre" />
          </div>
          <template #alt><AppButton block @click="ui.drawerKapat()">Sonuçları göster ({{ data?.meta.total ?? 0 }})</AppButton></template>
        </DrawerShell>
      </ClientOnly>
    </div>
  </div>
</template>

<style scoped>
.ust-alan { background: var(--kart); }
/* Gerçek sitede yol, başlık ve şerit ekranın %85'i genişliğinde ortalı */
@media (min-width: 701px) { .ust-alan > .kapsayici { width: 85%; max-width: none; padding: 0; } }
.baslik-satiri { display: flex; justify-content: space-between; align-items: center; gap: 16px; height: 32px; }
/* Yazı tipimiz gerçek sitedekinden geniş olduğu için punto biraz küçük (28 → 25, 24 → 22) */
.sayfa-basligi { font-size: 25px; line-height: 32px; color: var(--vurgu); margin: 0; }
@media (max-width: 991px) { .baslik-satiri { height: 28px; } .sayfa-basligi { font-size: 22px; line-height: 28px; } }
@media (max-width: 700px) { .ust-alan > .kapsayici { width: 93%; padding: 0; } }
.urunler { padding-top: 15px; }
@media (max-width: 700px) { .urunler { padding-top: 24px; } }
.cekmece-ic { padding: 18px 0; display: grid; gap: 20px; }
</style>
