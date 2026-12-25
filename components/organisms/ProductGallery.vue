<!-- ORGANISM: ürün detayındaki görsel galerisi (çerçeveli büyük görsel + altında küçük resimler).
     Kullanım: <ProductGallery :gorseller="urun.images" :ad="urun.name" etiket="yeni" /> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ gorseller: string[]; ad: string; etiket?: string }>(), { etiket: "" });
const secili = ref(0);
</script>

<template>
  <div class="galeri">
    <div class="buyuk">
      <AppImage :src="props.gorseller[secili] ?? ''" :alt="props.ad" oran="678/427" eager />
      <div v-if="props.etiket" class="rozet">
        <img src="/img/rozet.svg" width="90" height="64" alt="">
        <span>{{ props.etiket }}</span>
      </div>
      <!-- Köşedeki favori butonu gibi ekler için -->
      <div class="kose"><slot /></div>
    </div>
    <div class="kucukler">
      <button
        v-for="(g, i) in props.gorseller" :key="g" type="button" :class="{ secili: i === secili }"
        :aria-label="`${i + 1}. görsel`" @click="secili = i"
      >
        <AppImage :src="g" :alt="`${props.ad} görsel ${i + 1}`" oran="75/47" />
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Ölçüler gerçek siteden: 486px yüksekliğinde ince gri çerçeve, küçük resim 77×62 */
.galeri { display: grid; gap: 24px; }
.galeri :deep(.gorsel) { background: transparent; }
.buyuk { position: relative; height: 486px; border: 1px solid var(--cizgi-gri); background: var(--yuzey); display: grid; place-items: center; }
.buyuk > :deep(.gorsel) { width: 100%; max-width: 678px; }
.buyuk > :deep(.gorsel img), .kucukler :deep(img) { object-fit: contain; }
.kose { position: absolute; top: 14px; left: 14px; }
.kucukler { display: flex; gap: 10px; }
.kucukler button { width: 77px; height: 62px; padding: 0; border: 1px solid var(--cizgi-gri); background: var(--yuzey); display: grid; align-items: center; }
.kucukler button.secili:not(:only-child) { border-color: var(--vurgu); }
/* Turuncu etiket çerçevenin sağından 8px taşar */
.rozet { position: absolute; top: 30px; right: -8px; width: 90px; height: 64px; pointer-events: none; }
.rozet img { display: block; width: 100%; height: 100%; }
.rozet span {
  position: absolute; top: 19px; left: 6px; right: 8px; text-align: center;
  color: #fff; font-family: var(--font-el-yazisi); font-size: 20px;
}
@media (max-width: 700px) {
  .buyuk { height: auto; }
  .buyuk > :deep(.gorsel) { max-width: none; }
  .rozet { top: 12px; width: 64px; height: 46px; }
  .rozet span { top: 13px; font-size: 14px; }
}
</style>
