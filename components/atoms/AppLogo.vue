<!-- ATOM: site logosu.
     beyaz=true → gerçek sitenin beyaz "Şeften İste" logosu (bordo başlıkta kullanılır, hocanın izniyle sitedeki resim).
     beyaz=false → kendi çizdiğimiz bordo logo (açık zeminli yerlerde: üye girişi, ödeme, footer). -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ yukseklik?: number; beyaz?: boolean }>(), { yukseklik: 44, beyaz: false });
</script>

<template>
  <img
    :src="props.beyaz ? '/img/logo-beyaz.png' : '/img/logo.svg'"
    :class="{ renkli: !props.beyaz }"
    alt="Tavuk Dünyası Online Sipariş"
    :style="{ height: props.yukseklik + 'px', width: 'auto' }"
  >
</template>

<style scoped>
/* Bordo logo koyu zeminde okunmaz; karanlık temada açık bir kutunun içinde durur */
:global([data-tema="karanlik"] img.renkli) { padding: 4px 14px 4px 6px; border-radius: 40px; background: #fdfcfd; }
</style>
