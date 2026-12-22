<!-- ATOM: site logosu.
     beyaz=true → gerçek sitenin beyaz "Şeften İste" logosu (bordo başlıkta kullanılır, hocanın izniyle sitedeki resim).
     beyaz=false → kendi çizdiğimiz bordo logo (açık zeminli yerlerde: üye girişi, ödeme, footer). -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ yukseklik?: number; beyaz?: boolean }>(), { yukseklik: 44, beyaz: false });
</script>

<template>
  <img
    :src="props.beyaz ? '/img/logo-beyaz.png' : '/img/logo.svg'"
    alt="Tavuk Dünyası Online Sipariş"
    :style="{ height: props.yukseklik + 'px', width: 'auto' }"
  >
</template>
