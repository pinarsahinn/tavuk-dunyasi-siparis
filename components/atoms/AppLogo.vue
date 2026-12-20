<!-- ATOM: site logosu (kendi çizdiğimiz basit logo, public/img/logo.svg) -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ yukseklik?: number }>(), { yukseklik: 44 });
</script>

<template>
  <img src="/img/logo.svg" alt="Tavuk Dünyası Online Sipariş" :style="{ height: props.yukseklik + 'px', width: 'auto' }">
</template>
