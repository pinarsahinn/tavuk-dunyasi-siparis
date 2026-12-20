<!-- MOLECULE: özet satırı "Ara toplam ........ 525 TL". Kullanım: <PriceRow etiket="Ara toplam" :tutar="525" /> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ etiket: string; tutar: number; vurgulu?: boolean; ucretsizYazisi?: boolean; eksi?: boolean }>(),
  { vurgulu: false, ucretsizYazisi: false, eksi: false });
const yazi = computed(() => new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(props.tutar) + " TL");
</script>

<template>
  <div class="satir" :class="{ vurgulu: props.vurgulu }">
    <span>{{ props.etiket }}</span>
    <strong v-if="props.ucretsizYazisi && props.tutar === 0" class="ucretsiz">Ücretsiz</strong>
    <strong v-else>{{ props.eksi ? "-" : "" }}{{ yazi }}</strong>
  </div>
</template>

<style scoped>
.satir { display: flex; justify-content: space-between; gap: 10px; padding: 6px 0; font-size: 14.5px; }
.vurgulu { font-size: 19px; padding-top: 12px; margin-top: 6px; border-top: 1px solid var(--cizgi); }
.vurgulu strong { color: var(--turuncu); font-family: var(--font-baslik); font-size: 24px; }
.ucretsiz { color: var(--yesil); }
</style>
