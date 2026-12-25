<!-- MOLECULE: sayfa numaraları. Kullanım: <PaginationBar v-model="sayfa" :toplam-sayfa="5" /> -->
<script setup lang="ts">
const model = defineModel<number>({ default: 1 });
const props = defineProps<{ toplamSayfa: number }>();

// Çok sayfa varsa 1 … 4 5 6 … 12 gibi kısaltır
const numaralar = computed<(number | "…")[]>(() => {
  const n = props.toplamSayfa, s = model.value;
  if (n <= 7) return Array.from({ length: n }, (_, i) => i + 1);
  const liste: (number | "…")[] = [1];
  if (s > 3) liste.push("…");
  for (let i = Math.max(2, s - 1); i <= Math.min(n - 1, s + 1); i++) liste.push(i);
  if (s < n - 2) liste.push("…");
  liste.push(n);
  return liste;
});
</script>

<template>
  <nav v-if="props.toplamSayfa > 1" class="sayfalama" aria-label="Sayfalar">
    <button type="button" :disabled="model === 1" aria-label="Önceki sayfa" @click="model--"><AppIcon name="sol" /></button>
    <template v-for="(n, i) in numaralar" :key="i">
      <span v-if="n === '…'" class="bosluk">…</span>
      <button v-else type="button" :class="{ aktif: n === model }" :aria-current="n === model ? 'page' : undefined" @click="model = n">{{ n }}</button>
    </template>
    <button type="button" :disabled="model === props.toplamSayfa" aria-label="Sonraki sayfa" @click="model++"><AppIcon name="sag" /></button>
  </nav>
</template>

<style scoped>
.sayfalama { display: flex; justify-content: center; align-items: center; gap: 6px; margin: 32px 0; flex-wrap: wrap; }
button {
  min-width: 42px; height: 42px; border-radius: 50%; border: 1.5px solid var(--cizgi); background: var(--kart);
  color: var(--vurgu); font-weight: 700; display: grid; place-items: center;
}
button:hover:not(:disabled) { border-color: var(--vurgu); }
button:disabled { opacity: 0.4; cursor: not-allowed; }
.aktif { background: var(--bordo); color: #fff; border-color: var(--bordo); }
.bosluk { color: var(--yazi-soluk); padding: 0 4px; }
</style>
