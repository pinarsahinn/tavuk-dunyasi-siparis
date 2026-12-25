<!-- ORGANISM: tabak resimli kategori şeridi (gerçek sitedeki gibi).
     Geniş ekranda 6 kategori görünür; oklar şeridi birer kategori kaydırır, sona gelince başa döner.
     Seçili kategorinin altında kırmızı çizgi olur (CategoryCard içinde). -->
<script setup lang="ts">
// Gerçek sitede noktalar sadece kategori sayfasında var, ana sayfada yok
// Telefonda gerçek sitede ana sayfada 3, kategori sayfasında 2 kategori görünüyor
const props = withDefaults(defineProps<{ noktalar?: boolean; telefondaUc?: boolean }>(), { noktalar: true, telefondaUc: false });
const catalog = useCatalogStore();
const route = useRoute();
const serit = ref<HTMLElement | null>(null);
/** Şeritte en solda görünen kategorinin sırası (aktif nokta) */
const ilkGorunen = ref(0);

const ogeGenisligi = () => (serit.value?.firstElementChild as HTMLElement | null)?.offsetWidth ?? 1;

// Oklar şeridi bir kategori kadar kaydırır (gerçek sitedeki gibi); sona gelince başa döner
const kaydir = (yon: 1 | -1) => {
  const el = serit.value;
  if (!el) return;
  const son = el.scrollWidth - el.clientWidth;
  if (yon === 1 && el.scrollLeft >= son - 2) el.scrollTo({ left: 0, behavior: "smooth" });
  else if (yon === -1 && el.scrollLeft <= 2) el.scrollTo({ left: son, behavior: "smooth" });
  else el.scrollBy({ left: yon * ogeGenisligi(), behavior: "smooth" });
};
// Noktaya basınca o kategori en sola gelir
const git = (i: number) => serit.value?.scrollTo({ left: i * ogeGenisligi(), behavior: "smooth" });
// Kaydırıldıkça hangi noktanın koyu olacağını hesapla
const kaydirildi = () => { if (serit.value) ilkGorunen.value = Math.round(serit.value.scrollLeft / ogeGenisligi()); };
</script>

<template>
  <nav class="kategori-seridi" :class="{ uclu: props.telefondaUc }" aria-label="Kategoriler">
    <div class="kapsayici ic">
      <button type="button" class="ok" aria-label="Önceki kategoriler" @click="kaydir(-1)"><AppIcon name="sol" :size="34" /></button>
      <ul ref="serit" @scroll.passive="kaydirildi">
        <li v-for="k in catalog.categories" :key="k.id">
          <CategoryCard :kategori="k" :aktif="route.path === `/kategori/${k.slug}`" />
        </li>
      </ul>
      <button type="button" class="ok" aria-label="Sonraki kategoriler" @click="kaydir(1)"><AppIcon name="sag" :size="34" /></button>
    </div>
    <div v-if="props.noktalar" class="noktalar">
      <button
        v-for="(k, i) in catalog.categories" :key="k.id" type="button"
        :class="{ aktif: i === ilkGorunen }" :aria-label="`${k.name} kategorisine kaydır`" @click="git(i)"
      />
    </div>
  </nav>
</template>

<style scoped>
.kategori-seridi { background: var(--kart); padding: 39px 0 0; }
.ic { display: flex; align-items: center; gap: 8px; }
/* Gerçek sitede şerit ekranın %85'i genişliğinde ortalı */
/* Kategoriler %85 genişlikte; oklar bu alanın dışında (40px ok + 8px boşluk, iki yanda) */
@media (min-width: 701px) { .ic { width: calc(85% + 96px); max-width: none; padding: 0; } }
ul {
  flex: 1; display: flex; list-style: none; margin: 0; padding: 0 0 27px;
  overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
}
ul::-webkit-scrollbar { display: none; }
li { flex: 0 0 calc(100% / 6); min-width: 0; scroll-snap-align: start; }
.ok { flex-shrink: 0; width: 40px; height: 40px; border: 0; background: none; color: var(--vurgu); display: grid; place-items: center; }
/* Şeridin altındaki noktalar (gerçek sitede gri zeminin üstünde) */
.noktalar { display: flex; justify-content: center; gap: 0; padding: 3px 0 2px; background: var(--zemin); }
.noktalar button { width: 20px; height: 20px; padding: 6px; border: 0; background: none; }
.noktalar button::before { content: ""; display: block; width: 8px; height: 8px; border-radius: 50%; background: var(--nokta); }
.noktalar button.aktif::before { background: var(--yazi); }
/* Kaç kategori görünür (gerçek siteden): bilgisayar 6, küçük bilgisayar 5, tablet 3 (ana sayfada 4), telefon 2 (ana sayfada 3) */
@media (max-width: 1199px) { li { flex-basis: calc(100% / 5); } }
@media (max-width: 991px) { li { flex-basis: calc(100% / 3); } .uclu li { flex-basis: calc(100% / 4); } }
/* Tablette gerçek sitede nokta yok; gri boşluk kalır */
@media (min-width: 481px) and (max-width: 991px) { .noktalar { visibility: hidden; } }
@media (max-width: 480px) { li { flex-basis: calc(100% / 2); } .uclu li { flex-basis: calc(100% / 3); } }
/* Telefonda gerçek sitede ok ve nokta yok; şerit parmakla kaydırılır */
@media (max-width: 700px) {
  .ok, .noktalar { display: none; }
  .ic { width: 93%; padding: 0; }
  .uclu { padding-top: 16px; }
  .uclu ul { padding-bottom: 2px; }
}
</style>
