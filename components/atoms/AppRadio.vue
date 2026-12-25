<!-- ATOM: tek seçimlik düğme. Kullanım: <AppRadio v-model="odeme" value="kart" name="odeme">Kredi kartı</AppRadio> -->
<script setup lang="ts">
const model = defineModel<string>({ default: "" });
const props = defineProps<{ value: string; name: string }>();
</script>

<template>
  <label class="secenek" :class="{ secili: model === props.value }">
    <input v-model="model" type="radio" :name="props.name" :value="props.value">
    <span class="nokta" aria-hidden="true" />
    <span><slot /></span>
  </label>
</template>

<style scoped>
.secenek {
  display: flex; align-items: center; gap: 12px; padding: 14px 16px; cursor: pointer;
  border: 1.5px solid var(--cizgi); border-radius: 12px; background: var(--yuzey); transition: border-color 0.15s;
}
.secili { border-color: var(--vurgu); background: var(--bordo-acik); }
input { position: absolute; opacity: 0; width: 0; height: 0; }
.nokta { width: 20px; height: 20px; border-radius: 50%; border: 2px solid var(--cizgi); flex-shrink: 0; }
.secili .nokta { border: 6px solid var(--vurgu); }
input:focus-visible + .nokta { outline: 2px solid var(--vurgu); outline-offset: 2px; }
</style>
