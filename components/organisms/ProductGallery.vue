<!-- ORGANISM: ürün detayındaki görsel galerisi (büyük görsel + küçük resimler). -->
<script setup lang="ts">
const props = defineProps<{ gorseller: string[]; ad: string }>();
const secili = ref(0);
</script>

<template>
  <div class="galeri">
    <div class="buyuk"><AppImage :src="props.gorseller[secili] ?? ''" :alt="props.ad" oran="4/3" eager /></div>
    <div v-if="props.gorseller.length > 1" class="kucukler">
      <button
        v-for="(g, i) in props.gorseller" :key="g" type="button" :class="{ secili: i === secili }"
        :aria-label="`${i + 1}. görsel`" @click="secili = i"
      >
        <AppImage :src="g" :alt="`${props.ad} görsel ${i + 1}`" oran="4/3" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.galeri { display: grid; gap: 12px; }
.buyuk { border-radius: 20px; overflow: hidden; background: var(--kart); }
.kucukler { display: flex; gap: 10px; }
.kucukler button { width: 96px; padding: 0; border: 2px solid transparent; border-radius: 12px; overflow: hidden; background: none; }
.kucukler button.secili { border-color: var(--bordo); }
</style>
