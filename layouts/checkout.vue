<!-- TEMPLATE (layout): ödeme adımları iskeleti = logo + adım göstergesi + güvenli ödeme notu.
     Hangi adımda olunduğu sayfanın meta bilgisinden okunur (definePageMeta({ adim: 0 })). -->
<script setup lang="ts">
const route = useRoute();
const adim = computed(() => (typeof route.meta.adim === "number" ? route.meta.adim : 0));
</script>

<template>
  <div class="odeme-iskeleti">
    <header>
      <div class="kapsayici ic">
        <NuxtLink to="/" aria-label="Ana sayfa"><AppLogo /></NuxtLink>
        <StepIndicator :adimlar="['Adres', 'Teslimat', 'Ödeme']" :aktif="adim" />
        <span class="guvenli"><AppIcon name="onay" :size="18" /> Güvenli ödeme</span>
      </div>
    </header>
    <main class="kapsayici"><slot /></main>
  </div>
</template>

<style scoped>
.odeme-iskeleti { min-height: 100vh; }
header { background: var(--yuzey); border-bottom: 1px solid var(--cizgi); padding: 14px 0; margin-bottom: 24px; }
.ic { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.guvenli { display: flex; align-items: center; gap: 6px; color: var(--yesil); font-weight: 700; font-size: 14px; }
main { padding-bottom: 60px; }
@media (max-width: 640px) { .guvenli { display: none; } }
</style>
