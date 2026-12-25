<!-- ATOM: yüklenirken görünen gri yer tutucu kutu. Kullanım: <AppSkeleton :height="200" /> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ width?: string; height?: number; radius?: number }>(),
  { width: "100%", height: 16, radius: 8 });
</script>

<template>
  <span class="iskelet" aria-hidden="true" :style="{ width: props.width, height: props.height + 'px', borderRadius: props.radius + 'px' }" />
</template>

<style scoped>
.iskelet {
  display: block; background: linear-gradient(90deg, var(--iskelet-1) 25%, var(--iskelet-2) 50%, var(--iskelet-1) 75%);
  background-size: 200% 100%; animation: parla 1.2s infinite;
}
@keyframes parla { to { background-position: -200% 0; } }
</style>
