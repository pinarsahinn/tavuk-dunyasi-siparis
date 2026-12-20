<!-- ATOM: fiyat yazısı (sitedeki gibi büyük turuncu "525 TL").
     Kullanım: <AppPrice :value="525" />  ya da üstü çizili eski fiyat: <AppPrice :value="630" eski /> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ value: number; eski?: boolean; boyut?: "kucuk" | "orta" | "buyuk" }>(),
  { eski: false, boyut: "orta" });

// 1156 → "1.156 TL"
const yazi = computed(() => new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(props.value) + " TL");
</script>

<template>
  <span class="fiyat" :class="[props.boyut, { eski: props.eski }]">{{ yazi }}</span>
</template>

<style scoped>
.fiyat { font-family: var(--font-baslik); font-weight: 700; color: var(--turuncu); white-space: nowrap; }
.kucuk { font-size: 16px; }
.orta { font-size: 28px; }
.buyuk { font-size: 40px; }
.eski { color: var(--yazi-soluk); text-decoration: line-through; font-weight: 400; font-size: 15px; }
</style>
