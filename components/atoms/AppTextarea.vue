<!-- ATOM: çok satırlı metin kutusu. Kullanım: <AppTextarea v-model="not" :rows="3" /> -->
<script setup lang="ts">
const model = defineModel<string>({ default: "" });
const props = withDefaults(defineProps<{ placeholder?: string; rows?: number; id?: string; hata?: boolean; maxlength?: number }>(),
  { placeholder: "", rows: 4, hata: false });
</script>

<template>
  <textarea
    :id="props.id" v-model="model" :rows="props.rows" :placeholder="props.placeholder" :maxlength="props.maxlength"
    class="alan" :class="{ hatali: props.hata }" :aria-invalid="props.hata"
  />
</template>

<style scoped>
.alan {
  width: 100%; padding: 12px 16px; border: 1.5px solid var(--cizgi); border-radius: 12px;
  font: inherit; resize: vertical; outline: none; background: var(--yuzey);
}
.alan:focus { border-color: var(--vurgu); }
.hatali { border-color: var(--kirmizi); }
</style>
