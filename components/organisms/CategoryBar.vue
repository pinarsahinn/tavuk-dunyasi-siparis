<!-- ORGANISM: kategori şeridi (gerçek sitedeki gibi beyaz zemin, tabak resimleri, iki yanda oklar).
     Kategoriler catalog store'dan gelir (app.vue'da bir kere yüklenir).
     Ana sayfada slider'ın altında, kategori sayfasında başlığın altında kullanılır. -->
<script setup lang="ts">
const catalog = useCatalogStore();
const route = useRoute();
const serit = ref<HTMLElement | null>(null);

// Oklar şeridi görünen genişlik kadar kaydırır
const kaydir = (yon: 1 | -1) => {
  const el = serit.value;
  if (el) el.scrollBy({ left: yon * el.clientWidth * 0.8, behavior: "smooth" });
};
</script>

<template>
  <nav class="kategori-seridi" aria-label="Kategoriler">
    <div class="kapsayici ic">
      <button type="button" class="ok" aria-label="Önceki kategoriler" @click="kaydir(-1)"><AppIcon name="sol" :size="34" /></button>
      <ul ref="serit">
        <li v-for="k in catalog.categories" :key="k.id">
          <CategoryCard :kategori="k" :aktif="route.path === `/kategori/${k.slug}`" />
        </li>
      </ul>
      <button type="button" class="ok" aria-label="Sonraki kategoriler" @click="kaydir(1)"><AppIcon name="sag" :size="34" /></button>
    </div>
  </nav>
</template>

<style scoped>
.kategori-seridi { background: var(--kart); padding: 26px 0 22px; }
.ic { display: flex; align-items: center; gap: 8px; }
ul {
  flex: 1; display: flex; gap: 12px; list-style: none; margin: 0; padding: 0;
  overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
}
ul::-webkit-scrollbar { display: none; }
li { flex: 0 0 calc((100% - 4 * 12px) / 5); scroll-snap-align: start; }
.ok { flex-shrink: 0; width: 40px; height: 40px; border: 0; background: none; color: var(--bordo); display: grid; place-items: center; }
@media (max-width: 1024px) { li { flex-basis: calc((100% - 3 * 12px) / 4); } }
@media (max-width: 640px) { li { flex-basis: calc((100% - 2 * 12px) / 3); } .ok { width: 28px; } .kategori-seridi { padding: 16px 0; } }
</style>
