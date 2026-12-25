<!-- ATOM: buton. Kullanım: <AppButton variant="birincil" @click="...">Sepete Ekle</AppButton>
     "to" verilirse link olarak çalışır: <AppButton to="/sepet">Sepete Git</AppButton> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{
  variant?: "birincil" | "ikincil" | "cizgili" | "turuncu" | "metin";
  size?: "kucuk" | "orta" | "buyuk";
  type?: "button" | "submit";
  to?: string;
  block?: boolean;
  loading?: boolean;
  disabled?: boolean;
}>(), { variant: "birincil", size: "orta", type: "button", block: false, loading: false, disabled: false });

defineEmits<{ click: [event: MouseEvent] }>();
</script>

<template>
  <NuxtLink v-if="props.to" :to="props.to" class="buton" :class="[props.variant, props.size, { blok: props.block }]" @click="$emit('click', $event)">
    <slot />
  </NuxtLink>
  <button
    v-else
    :type="props.type"
    class="buton"
    :class="[props.variant, props.size, { blok: props.block }]"
    :disabled="props.disabled || props.loading"
    @click="$emit('click', $event)"
  >
    <!-- Atom başka bileşen kullanamaz, bu yüzden dönen çember burada kendi span'ı -->
    <span v-if="props.loading" class="donen" aria-label="Yükleniyor" />
    <slot v-else />
  </button>
</template>

<style scoped>
.buton {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  border: 2px solid transparent; border-radius: 48px;
  font-family: var(--font-baslik); font-weight: 700; letter-spacing: 0.2px;
  transition: background 0.15s, color 0.15s, transform 0.1s; white-space: nowrap;
}
.buton:active { transform: scale(0.98); }
.buton:disabled { opacity: 0.55; cursor: not-allowed; }
.kucuk { height: 36px; padding: 0 16px; font-size: 14px; }
.orta { height: 44px; padding: 0 24px; font-size: 16px; }
.buyuk { height: 52px; padding: 0 34px; font-size: 19px; }
.blok { width: 100%; }
.birincil { background: var(--bordo); color: #fff; }
.birincil:hover:not(:disabled) { background: var(--bordo-koyu); }
.ikincil { background: var(--kart); color: var(--vurgu); }
.ikincil:hover:not(:disabled) { background: var(--bordo-acik); }
.cizgili { background: transparent; color: var(--vurgu); border-color: var(--vurgu); }
.cizgili:hover:not(:disabled) { background: var(--bordo-acik); }
.turuncu { background: var(--turuncu-dolgu); color: #fff; }
.turuncu:hover:not(:disabled) { filter: brightness(0.93); }
.metin { background: none; color: var(--vurgu); padding: 0 6px; height: auto; }
.metin:hover { text-decoration: underline; }
.donen {
  width: 18px; height: 18px; border-radius: 50%;
  border: 2px solid currentColor; border-right-color: transparent;
  animation: don 0.7s linear infinite;
}
@keyframes don { to { transform: rotate(360deg); } }
</style>
