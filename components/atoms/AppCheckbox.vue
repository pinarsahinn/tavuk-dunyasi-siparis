<!-- ATOM: onay kutusu. Kullanım: <AppCheckbox v-model="kabul">Koşulları okudum</AppCheckbox> -->
<script setup lang="ts">
const model = defineModel<boolean>({ default: false });
const props = withDefaults(defineProps<{ id?: string; hata?: boolean }>(), { hata: false });
</script>

<template>
  <label class="onay" :class="{ hatali: props.hata }">
    <input :id="props.id" v-model="model" type="checkbox">
    <span class="kutu" aria-hidden="true" />
    <span class="metin"><slot /></span>
  </label>
</template>

<style scoped>
.onay { display: inline-flex; align-items: flex-start; gap: 10px; cursor: pointer; line-height: 1.4; }
input { position: absolute; opacity: 0; width: 0; height: 0; }
.kutu {
  width: 20px; height: 20px; flex-shrink: 0; border: 2px solid var(--cizgi); border-radius: 6px; background: var(--yuzey);
  display: grid; place-items: center; transition: 0.15s;
}
input:checked + .kutu { background: var(--bordo); border-color: var(--bordo); }
input:checked + .kutu::after { content: ""; width: 5px; height: 10px; border: solid #fff; border-width: 0 2px 2px 0; transform: rotate(45deg) translate(-1px, -1px); }
input:focus-visible + .kutu { outline: 2px solid var(--vurgu); outline-offset: 2px; }
.hatali .kutu { border-color: var(--kirmizi); }
.metin { font-size: 14px; }
</style>
