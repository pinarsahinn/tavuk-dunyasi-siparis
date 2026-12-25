<!-- MOLECULE: adet seçici [-] 2 [+]. Kullanım: <QuantitySelector v-model="adet" :min="1" :max="20" /> -->
<script setup lang="ts">
const model = defineModel<number>({ default: 1 });
const props = withDefaults(defineProps<{ min?: number; max?: number; kucuk?: boolean }>(), { min: 1, max: 20, kucuk: false });
</script>

<template>
  <div class="adet" :class="{ kucuk: props.kucuk }" role="group" aria-label="Adet">
    <button type="button" :aria-label="model <= props.min ? 'Ürünü çıkar' : 'Azalt'" @click="model = model - 1" :disabled="model < props.min">
      <AppIcon :name="model <= props.min && props.min === 0 ? 'cop' : 'eksi'" :size="18" />
    </button>
    <span class="sayi" aria-live="polite">{{ model }}</span>
    <button type="button" aria-label="Artır" :disabled="model >= props.max" @click="model = model + 1">
      <AppIcon name="arti" :size="18" />
    </button>
  </div>
</template>

<style scoped>
.adet { display: inline-flex; align-items: center; border: 1.5px solid var(--cizgi); border-radius: 48px; background: var(--yuzey); height: 44px; }
.kucuk { height: 36px; }
button { width: 40px; height: 100%; border: 0; background: none; color: var(--vurgu); display: grid; place-items: center; border-radius: 48px; }
button:hover:not(:disabled) { background: var(--bordo-acik); }
button:disabled { opacity: 0.35; cursor: not-allowed; }
.sayi { min-width: 28px; text-align: center; font-weight: 700; font-family: var(--font-baslik); font-size: 17px; }
</style>
