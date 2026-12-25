<!-- ATOM: ürün etiketi ("yeni", "indirim"). Kullanım: <AppTag tur="yeni">yeni</AppTag> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ tur?: "yeni" | "indirim" | "populer" | "notr" }>(), { tur: "notr" });
</script>

<template>
  <span class="etiket" :class="props.tur"><slot /></span>
</template>

<style scoped>
.etiket {
  display: inline-block; padding: 4px 10px; border-radius: 20px;
  font-family: var(--font-baslik); font-size: 13px; font-weight: 700; text-transform: lowercase;
}
.yeni { background: var(--turuncu-dolgu); color: #fff; }
.indirim { background: var(--bordo); color: #fff; }
.populer { background: #fff1d6; color: #8a5a00; }
.notr { background: var(--bordo-acik); color: var(--vurgu); }
</style>
