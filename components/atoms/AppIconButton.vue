<!-- ATOM: yuvarlak ikon butonu (içine ikon slot ile konur).
     Kullanım: <AppIconButton etiket="Menüyü aç"><AppIcon name="menu" /></AppIconButton> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ etiket: string; aktif?: boolean; sade?: boolean }>(), { aktif: false, sade: false });
defineEmits<{ click: [event: MouseEvent] }>();
</script>

<template>
  <button type="button" class="ikon-buton" :class="{ aktif: props.aktif, sade: props.sade }" :aria-label="props.etiket" :title="props.etiket" @click="$emit('click', $event)">
    <slot />
  </button>
</template>

<style scoped>
.ikon-buton {
  position: relative; display: inline-grid; place-items: center; width: 44px; height: 44px; flex-shrink: 0;
  border: 0; border-radius: 50%; background: var(--kart); color: var(--vurgu);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12); transition: background 0.15s;
}
.ikon-buton:hover { background: var(--bordo-acik); }
.aktif { background: var(--bordo); color: #fff; }
.aktif:hover { background: var(--bordo-koyu); }
.sade { box-shadow: none; background: transparent; }
</style>
