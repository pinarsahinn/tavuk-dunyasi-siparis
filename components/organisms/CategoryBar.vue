<!-- ORGANISM: kategoriler şeridi (sitedeki gibi yatay, kaydırılabilir).
     Kategoriler catalog store'dan gelir (app.vue'da bir kere yüklenir). -->
<script setup lang="ts">
const catalog = useCatalogStore();
const route = useRoute();
const aktif = (slug: string) => route.path === `/kategori/${slug}`;
</script>

<template>
  <nav class="kategori-seridi" aria-label="Kategoriler">
    <div class="kapsayici">
      <ul>
        <li v-for="k in catalog.categories" :key="k.id">
          <NuxtLink :to="`/kategori/${k.slug}`" :class="{ aktif: aktif(k.slug) }">{{ k.name }}</NuxtLink>
        </li>
        <li><NuxtLink to="/kampanyalar" class="kampanya" :class="{ aktif: route.path.startsWith('/kampanyalar') }">Kampanyalar</NuxtLink></li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.kategori-seridi { background: var(--bordo); }
ul { display: flex; gap: 6px; list-style: none; margin: 0; padding: 10px 0; overflow-x: auto; scrollbar-width: none; }
ul::-webkit-scrollbar { display: none; }
a {
  display: block; padding: 8px 16px; border-radius: 48px; white-space: nowrap;
  color: #fff; font-family: var(--font-baslik); font-weight: 700; font-size: 16px; transition: background 0.15s;
}
a:hover { background: rgba(255, 255, 255, 0.14); }
a.aktif { background: #fff; color: var(--bordo); }
.kampanya { background: var(--turuncu); }
</style>
