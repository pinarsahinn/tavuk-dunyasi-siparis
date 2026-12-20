<!-- MOLECULE: şube kutusu. Kullanım: <StoreCard :sube="s" /> -->
<script setup lang="ts">
import type { Store } from "~/types";
const props = defineProps<{ sube: Store }>();
</script>

<template>
  <div class="sube">
    <h3>{{ props.sube.name }}</h3>
    <p><AppIcon name="konum" :size="16" /> {{ props.sube.address }}</p>
    <p><AppIcon name="telefon" :size="16" /> {{ props.sube.phone }}</p>
    <AppTag tur="notr">{{ props.sube.hours }}</AppTag>
  </div>
</template>

<style scoped>
.sube { background: var(--kart); border-radius: var(--yaricap); padding: 18px; }
h3 { font-size: 19px; margin-bottom: 8px; }
p { display: flex; gap: 6px; align-items: flex-start; margin: 0 0 6px; font-size: 14px; color: var(--yazi-soluk); }
</style>
