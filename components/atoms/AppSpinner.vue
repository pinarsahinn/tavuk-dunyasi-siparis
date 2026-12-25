<!-- ATOM: yükleniyor çemberi. Kullanım: <AppSpinner :size="32" /> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ size?: number; renk?: string }>(), { size: 32, renk: "var(--vurgu)" });
</script>

<template>
  <span
    class="donen" role="status" aria-label="Yükleniyor"
    :style="{ width: props.size + 'px', height: props.size + 'px', borderColor: props.renk, borderRightColor: 'transparent' }"
  />
</template>

<style scoped>
.donen { display: inline-block; border-width: 3px; border-style: solid; border-radius: 50%; animation: don 0.7s linear infinite; }
@keyframes don { to { transform: rotate(360deg); } }
</style>
