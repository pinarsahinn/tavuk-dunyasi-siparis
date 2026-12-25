<!-- ATOM: açılır seçim kutusu. Kullanım: <AppSelect v-model="sira" :options="[{ value: 'a', label: 'A' }]" /> -->
<script setup lang="ts">
const model = defineModel<string>({ default: "" });
const props = withDefaults(defineProps<{
  options: { value: string; label: string }[];
  placeholder?: string;
  id?: string;
  hata?: boolean;
}>(), { hata: false });
</script>

<template>
  <select :id="props.id" v-model="model" class="secim" :class="{ hatali: props.hata }" :aria-invalid="props.hata">
    <option v-if="props.placeholder" value="" disabled>{{ props.placeholder }}</option>
    <option v-for="o in props.options" :key="o.value" :value="o.value">{{ o.label }}</option>
  </select>
</template>

<style scoped>
.secim {
  width: 100%; height: 48px; padding: 0 14px; border: 1.5px solid var(--cizgi); border-radius: 12px;
  background: var(--yuzey); font: inherit; color: var(--yazi); outline: none;
}
.secim:focus { border-color: var(--vurgu); }
.hatali { border-color: var(--kirmizi); }
</style>
