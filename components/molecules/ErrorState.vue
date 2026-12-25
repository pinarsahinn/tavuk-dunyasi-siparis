<!-- MOLECULE: veri çekilemediğinde gösterilen hata kutusu + "Tekrar dene".
     Kullanım: <ErrorState :mesaj="hataMetni(error)" @tekrar="refresh()" /> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ mesaj?: string }>(), { mesaj: "Bir şeyler ters gitti." });
const emit = defineEmits<{ tekrar: [] }>();
</script>

<template>
  <div class="hata-kutusu" role="alert">
    <strong>Veriler yüklenemedi</strong>
    <p>{{ props.mesaj }}</p>
    <AppButton variant="cizgili" size="kucuk" @click="emit('tekrar')">Tekrar dene</AppButton>
  </div>
</template>

<style scoped>
.hata-kutusu {
  display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center;
  padding: 32px 20px; background: var(--hata-zemin); border: 1px solid var(--hata-cizgi); border-radius: var(--yaricap); color: var(--kirmizi);
}
p { margin: 0 0 6px; color: var(--yazi); }
</style>
