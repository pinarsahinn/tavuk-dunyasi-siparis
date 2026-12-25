<!-- ATOM: küçük sayı/etiket rozeti (ör. sepet ikonundaki adet). Kullanım: <AppBadge>3</AppBadge> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ renk?: "turuncu" | "bordo" | "yesil" }>(), { renk: "turuncu" });
</script>

<template>
  <span class="rozet" :class="props.renk"><slot /></span>
</template>

<style scoped>
.rozet {
  display: inline-grid; place-items: center; min-width: 20px; height: 20px; padding: 0 6px;
  border-radius: 10px; font-size: 12px; font-weight: 700; color: #fff; line-height: 1;
}
.turuncu { background: var(--turuncu-dolgu); }
.bordo { background: var(--bordo); }
.yesil { background: var(--yesil); }
</style>
