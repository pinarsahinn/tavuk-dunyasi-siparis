<!-- ORGANISM: bilgilendirme sayfalarının ortak çerçevesi (başlık, yol, metin kutusu).
     Metin slot ile gelir. Kullanım: <StaticPage baslik="Hakkımızda">...</StaticPage> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ baslik: string; guncelleme?: string }>(), { guncelleme: "" });
</script>

<template>
  <div class="kapsayici">
    <Breadcrumb :items="[{ ad: props.baslik }]" />
    <article class="metin">
      <h1 class="sayfa-basligi">{{ props.baslik }}</h1>
      <p v-if="props.guncelleme" class="tarih">Son güncelleme: {{ props.guncelleme }}</p>
      <slot />
    </article>
  </div>
</template>

<style scoped>
.metin { background: var(--kart); border-radius: var(--yaricap); padding: 30px 34px; max-width: 860px; line-height: 1.7; }
.metin :deep(h2) { font-size: 23px; margin: 26px 0 8px; }
.metin :deep(p), .metin :deep(li) { color: #3d3438; }
.tarih { font-size: 13px; color: var(--yazi-soluk) !important; margin-top: -10px; }
@media (max-width: 640px) { .metin { padding: 20px; } }
</style>
