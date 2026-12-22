<!-- ORGANISM: header'daki arama. SearchBar molekülünü kullanır, önerileri API'den çeker.
     Her tuşta değil, yazmayı bıraktıktan 300 ms sonra istek atar (useDebounce). -->
<script setup lang="ts">
import type { SearchSuggestion } from "~/types";

const { aramaOnerileri } = useProducts();
const aranan = ref("");
const gecikmeli = useDebounce(aranan, 300);
const oneriler = ref<SearchSuggestion[]>([]);
const yukleniyor = ref(false);

watch(gecikmeli, async q => {
  if (q.trim().length < 1) { oneriler.value = []; return; }
  yukleniyor.value = true;
  try {
    oneriler.value = (await aramaOnerileri(q.trim())).data;
  } catch {
    oneriler.value = [];
  } finally {
    yukleniyor.value = false;
  }
});

const ara = (q: string) => navigateTo({ path: "/arama", query: { q } });
const sec = (slug: string) => { aranan.value = ""; navigateTo(`/urun/${slug}`); };
</script>

<template>
  <SearchBar v-model="aranan" :oneriler="oneriler" :yukleniyor="yukleniyor" @ara="ara" @sec="sec" />
</template>
