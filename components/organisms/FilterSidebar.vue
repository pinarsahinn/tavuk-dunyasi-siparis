<!-- ORGANISM: filtre paneli (kategori, marka, fiyat aralığı).
     Masaüstünde sayfanın solunda durur; mobilde "Filtrele" butonuyla çekmecede açılır.
     Seçimler v-model ile sayfaya bildirilir, sayfa da adres çubuğuna (?brand=...) yazar. -->
<script setup lang="ts">
export interface FiltreDegerleri { brand: string; minPrice: string; maxPrice: string }

const model = defineModel<FiltreDegerleri>({ required: true });
const props = withDefaults(defineProps<{ kategoriGoster?: boolean }>(), { kategoriGoster: true });
const catalog = useCatalogStore();
const route = useRoute();

const markaSecenekleri = computed(() => [{ value: "", label: "Tüm markalar" }, ...catalog.brands.map(b => ({ value: b.slug, label: b.name }))]);
const alan = <K extends keyof FiltreDegerleri>(k: K) => computed({
  get: () => model.value[k],
  set: (v: string) => { model.value = { ...model.value, [k]: v }; }
});
const marka = alan("brand");
const enAz = alan("minPrice");
const enCok = alan("maxPrice");
const temizle = () => { model.value = { brand: "", minPrice: "", maxPrice: "" }; };
</script>

<template>
  <div class="filtre">
    <section v-if="props.kategoriGoster">
      <h3>Kategoriler</h3>
      <ul>
        <li v-for="k in catalog.categories" :key="k.id">
          <NuxtLink :to="`/kategori/${k.slug}`" :class="{ aktif: route.params.slug === k.slug }">{{ k.name }}</NuxtLink>
        </li>
      </ul>
    </section>
    <section>
      <h3>Marka</h3>
      <AppSelect v-model="marka" :options="markaSecenekleri" />
    </section>
    <section>
      <h3>Fiyat aralığı (TL)</h3>
      <div class="fiyat">
        <label class="gorunmez" for="en-az">En az</label>
        <AppInput id="en-az" v-model="enAz" type="number" placeholder="En az" />
        <span>–</span>
        <label class="gorunmez" for="en-cok">En çok</label>
        <AppInput id="en-cok" v-model="enCok" type="number" placeholder="En çok" />
      </div>
    </section>
    <AppButton variant="cizgili" size="kucuk" block @click="temizle">Filtreleri temizle</AppButton>
  </div>
</template>

<style scoped>
.filtre { display: grid; gap: 22px; }
h3 { font-size: 18px; margin-bottom: 10px; }
ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
a { display: block; padding: 6px 10px; border-radius: 8px; font-size: 14px; }
a:hover { background: var(--bordo-acik); }
a.aktif { background: var(--bordo); color: #fff; font-weight: 700; }
.fiyat { display: flex; align-items: center; gap: 8px; }
</style>
