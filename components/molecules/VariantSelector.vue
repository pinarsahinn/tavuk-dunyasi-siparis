<!-- MOLECULE: varyant seçimi (pilav/patates, içecek, boy). Kullanım: <VariantSelector v-model="varyantId" :varyantlar="urun.variants" /> -->
<script setup lang="ts">
import type { ProductVariant } from "~/types";
const model = defineModel<string>({ default: "" });
const props = withDefaults(defineProps<{ varyantlar: ProductVariant[]; baslik?: string }>(), { baslik: "Seçiminiz" });
</script>

<template>
  <fieldset class="varyantlar">
    <legend>{{ props.baslik }}</legend>
    <AppRadio v-for="v in props.varyantlar" :key="v.id" v-model="model" :value="v.id" name="varyant">
      {{ v.name }}<span v-if="v.extraPrice" class="ek"> +{{ v.extraPrice }} TL</span>
    </AppRadio>
  </fieldset>
</template>

<style scoped>
.varyantlar { border: 0; padding: 0; margin: 0; display: grid; gap: 8px; }
legend { font-weight: 700; margin-bottom: 10px; font-family: var(--font-baslik); font-size: 17px; color: var(--bordo); }
.ek { color: var(--turuncu); font-weight: 700; }
</style>
