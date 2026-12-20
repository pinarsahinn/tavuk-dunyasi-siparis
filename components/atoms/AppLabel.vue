<!-- ATOM: form alanının başlığı. Kullanım: <AppLabel for="eposta" zorunlu>E-posta</AppLabel> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ for?: string; zorunlu?: boolean }>(), { zorunlu: false });
</script>

<template>
  <label :for="props.for" class="etiket"><slot /><span v-if="props.zorunlu" class="yildiz" aria-hidden="true"> *</span></label>
</template>

<style scoped>
.etiket { display: block; font-weight: 600; font-size: 14px; margin-bottom: 6px; color: var(--yazi); }
.yildiz { color: var(--kirmizi); }
</style>
