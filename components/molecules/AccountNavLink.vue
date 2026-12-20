<!-- MOLECULE: hesabım yan menüsündeki bir link. Kullanım: <AccountNavLink to="/hesabim/adreslerim" ikon="konum">Adreslerim</AccountNavLink> -->
<script setup lang="ts">
import type { IconName } from "../atoms/AppIcon.vue";
const props = withDefaults(defineProps<{ to: string; ikon: IconName; tam?: boolean }>(), { tam: false });
</script>

<template>
  <NuxtLink :to="props.to" class="link" :exact-active-class="props.tam ? 'aktif' : undefined" :active-class="props.tam ? undefined : 'aktif'">
    <AppIcon :name="props.ikon" :size="20" /><span><slot /></span>
  </NuxtLink>
</template>

<style scoped>
.link { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 12px; font-weight: 600; color: var(--yazi); }
.link:hover { background: var(--bordo-acik); }
.aktif { background: var(--bordo); color: #fff; }
.aktif:hover { background: var(--bordo-koyu); }
</style>
