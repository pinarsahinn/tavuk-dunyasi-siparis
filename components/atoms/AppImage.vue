<!-- ATOM: görsel. Yüklenemezse yerine gri kutu gösterir.
     Kullanım: <AppImage :src="urun.images[0]" :alt="urun.name" oran="4/3" />
     telefon-src verilirse 700px ve altında o resim gösterilir. -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ src: string; alt: string; oran?: string; eager?: boolean; telefonSrc?: string }>(),
  { oran: "4/3", eager: false, telefonSrc: undefined });
const bozuk = ref(false);
</script>

<template>
  <div class="gorsel" :style="{ aspectRatio: props.oran }">
    <picture v-if="!bozuk">
      <source v-if="props.telefonSrc" media="(max-width: 700px)" :srcset="props.telefonSrc">
      <img :src="props.src" :alt="props.alt" :loading="props.eager ? 'eager' : 'lazy'" @error="bozuk = true">
    </picture>
    <span v-else class="bos">{{ props.alt }}</span>
  </div>
</template>

<style scoped>
.gorsel { width: 100%; overflow: hidden; background: var(--gorsel-zemin); }
picture { display: contents; }
img { width: 100%; height: 100%; object-fit: cover; }
.bos { display: grid; place-items: center; height: 100%; color: var(--yazi-soluk); font-size: 13px; padding: 10px; text-align: center; }
</style>
