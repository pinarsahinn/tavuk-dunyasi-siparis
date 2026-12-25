<!-- MOLECULE: sepetteki bir satır (görsel, ad, varyant, adet seçici, fiyat, sil).
     Kullanım: <CartItemRow :satir="s" @adet="(n) => ..." @sil="..." /> -->
<script setup lang="ts">
import type { CartItem } from "~/types";

const props = withDefaults(defineProps<{ satir: CartItem; kucuk?: boolean }>(), { kucuk: false });
const emit = defineEmits<{ adet: [adet: number]; sil: [] }>();

const adet = computed({
  get: () => props.satir.quantity,
  set: (n: number) => emit("adet", n)
});
</script>

<template>
  <div class="satir" :class="{ kucuk: props.kucuk }">
    <NuxtLink :to="`/urun/${props.satir.slug}`" class="resim">
      <AppImage :src="props.satir.image" :alt="props.satir.name" oran="1/1" />
    </NuxtLink>
    <div class="bilgi">
      <NuxtLink :to="`/urun/${props.satir.slug}`" class="ad">{{ props.satir.name }}</NuxtLink>
      <span v-if="props.satir.variantName" class="varyant">{{ props.satir.variantName }}</span>
      <div class="alt">
        <QuantitySelector v-model="adet" :min="0" kucuk />
        <AppPrice :value="props.satir.unitPrice * props.satir.quantity" boyut="kucuk" />
      </div>
    </div>
    <button type="button" class="sil" aria-label="Ürünü sepetten çıkar" @click="emit('sil')"><AppIcon name="kapat" :size="18" /></button>
  </div>
</template>

<style scoped>
.satir { position: relative; display: flex; gap: 14px; padding: 14px 0; border-bottom: 1px solid var(--cizgi); }
.resim { width: 92px; flex-shrink: 0; border-radius: 12px; overflow: hidden; }
.kucuk .resim { width: 72px; }
.bilgi { flex: 1; display: flex; flex-direction: column; gap: 4px; min-width: 0; padding-right: 28px; }
.ad { font-family: var(--font-baslik); font-weight: 700; color: var(--vurgu); font-size: 17px; }
.varyant { font-size: 13px; color: var(--yazi-soluk); }
.alt { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: auto; }
.sil { position: absolute; top: 12px; right: 0; border: 0; background: none; color: var(--yazi-soluk); padding: 4px; }
.sil:hover { color: var(--kirmizi); }
</style>
