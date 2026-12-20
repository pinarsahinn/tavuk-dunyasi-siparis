<!-- MOLECULE: fiyat + (varsa) üstü çizili eski fiyat + indirim yüzdesi.
     Kullanım: <ProductPrice :fiyat="525" :eski-fiyat="630" /> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ fiyat: number; eskiFiyat?: number | null; boyut?: "kucuk" | "orta" | "buyuk" }>(),
  { eskiFiyat: null, boyut: "orta" });
const indirim = computed(() =>
  props.eskiFiyat && props.eskiFiyat > props.fiyat ? Math.round((1 - props.fiyat / props.eskiFiyat) * 100) : 0);
</script>

<template>
  <div class="urun-fiyati">
    <div v-if="indirim" class="ust">
      <AppPrice :value="props.eskiFiyat!" eski />
      <AppTag tur="indirim">%{{ indirim }}</AppTag>
    </div>
    <AppPrice :value="props.fiyat" :boyut="props.boyut" />
  </div>
</template>

<style scoped>
.urun-fiyati { display: flex; flex-direction: column; gap: 2px; }
.ust { display: flex; align-items: center; gap: 8px; }
</style>
