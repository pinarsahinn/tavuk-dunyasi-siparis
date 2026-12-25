<!-- ATOM: metin kutusu. Kullanım: <AppInput v-model="eposta" type="email" placeholder="E-posta" :hata="!!hataMesaji" /> -->
<script setup lang="ts">
const model = defineModel<string>({ default: "" });
const props = withDefaults(defineProps<{
  type?: "text" | "email" | "password" | "tel" | "search" | "number";
  placeholder?: string;
  id?: string;
  hata?: boolean;
  autocomplete?: string;
  maxlength?: number;
}>(), { type: "text", placeholder: "", hata: false });
</script>

<template>
  <input
    :id="props.id"
    v-model="model"
    :type="props.type"
    :placeholder="props.placeholder"
    :autocomplete="props.autocomplete"
    :maxlength="props.maxlength"
    :aria-invalid="props.hata"
    class="girdi"
    :class="{ hatali: props.hata }"
  >
</template>

<style scoped>
.girdi {
  width: 100%; height: 48px; padding: 0 16px;
  border: 1.5px solid var(--cizgi); border-radius: 12px; background: var(--yuzey);
  font: inherit; color: var(--yazi); outline: none; transition: border-color 0.15s;
}
.girdi:focus { border-color: var(--vurgu); }
.hatali { border-color: var(--kirmizi); }
</style>
