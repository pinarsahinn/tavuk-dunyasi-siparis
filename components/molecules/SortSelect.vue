<!-- MOLECULE: sıralama seçimi. Kullanım: <SortSelect v-model="sira" /> -->
<script setup lang="ts">
import type { SortOption } from "~/types";
const model = defineModel<SortOption>({ default: "onerilen" });

const SECENEKLER: { value: SortOption; label: string }[] = [
  { value: "onerilen", label: "Önerilen" },
  { value: "fiyat-artan", label: "Fiyat: Düşükten yükseğe" },
  { value: "fiyat-azalan", label: "Fiyat: Yüksekten düşüğe" },
  { value: "puan", label: "En yüksek puan" },
  { value: "yeni", label: "En yeniler" }
];
// AppSelect string ile çalışır; burada SortOption tipine çeviriyoruz
const deger = computed({ get: () => model.value, set: (v: string) => { model.value = v as SortOption; } });
</script>

<template>
  <div class="siralama">
    <label for="siralama" class="gorunmez">Sırala</label>
    <AppSelect id="siralama" v-model="deger" :options="SECENEKLER" />
  </div>
</template>

<style scoped>
.siralama { min-width: 230px; }
@media (max-width: 640px) { .siralama { min-width: 0; flex: 1; } }
</style>
