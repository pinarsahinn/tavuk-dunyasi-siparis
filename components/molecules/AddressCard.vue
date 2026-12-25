<!-- MOLECULE: kayıtlı adres kutusu. "secilebilir" verilirse ödeme adımındaki gibi seçilir.
     Kullanım: <AddressCard :adres="a" @duzenle="..." @sil="..." /> -->
<script setup lang="ts">
import type { Address } from "~/types";
const props = withDefaults(defineProps<{ adres: Address; secili?: boolean; secilebilir?: boolean }>(), { secili: false, secilebilir: false });
const emit = defineEmits<{ duzenle: []; sil: []; sec: [] }>();
</script>

<template>
  <div class="adres" :class="{ secili: props.secili, secilebilir: props.secilebilir }" @click="props.secilebilir && emit('sec')">
    <div class="ust">
      <span class="baslik"><AppIcon name="konum" :size="18" /> {{ props.adres.title }}</span>
      <AppTag v-if="props.adres.isDefault" tur="notr">varsayılan</AppTag>
    </div>
    <p class="kisi">{{ props.adres.fullName }} · {{ props.adres.phone }}</p>
    <p class="adres-metni">{{ props.adres.neighborhood }}, {{ props.adres.line }}<br>{{ props.adres.district }} / {{ props.adres.city }}</p>
    <div class="butonlar" @click.stop>
      <AppButton variant="metin" size="kucuk" @click="emit('duzenle')">Düzenle</AppButton>
      <AppButton variant="metin" size="kucuk" @click="emit('sil')">Sil</AppButton>
    </div>
  </div>
</template>

<style scoped>
.adres { background: var(--yuzey); border: 1.5px solid var(--cizgi); border-radius: 14px; padding: 16px 18px; }
.secilebilir { cursor: pointer; }
.secili { border-color: var(--vurgu); background: var(--bordo-acik); }
.ust { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.baslik { display: flex; align-items: center; gap: 6px; font-family: var(--font-baslik); font-weight: 700; color: var(--vurgu); font-size: 17px; }
.kisi { margin: 8px 0 4px; font-weight: 600; font-size: 14px; }
.adres-metni { margin: 0; color: var(--yazi-soluk); font-size: 13.5px; line-height: 1.5; }
.butonlar { display: flex; gap: 6px; margin-top: 10px; }
</style>
