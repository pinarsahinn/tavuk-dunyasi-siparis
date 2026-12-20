<!-- SAYFA: Sepet (/sepet)  ·  Render: CSR (sepet tarayıcıda/kullanıcıya özel) -->
<script setup lang="ts">
const sepet = useCartStore();
const auth = useAuthStore();
useSayfaSeo("Sepetim", "Sepetinizdeki ürünler");
useSeoMeta({ robots: "noindex" });

const devam = () => navigateTo(auth.girisli ? "/odeme/adres" : { path: "/uye-girisi", query: { yonlendir: "/odeme/adres" } });
</script>

<template>
  <div class="kapsayici">
    <Breadcrumb :items="[{ ad: 'Sepetim' }]" />
    <h1 class="sayfa-basligi">Sepetim</h1>
    <EmptyState v-if="sepet.bosMu" ikon="sepet" baslik="Sepetin boş" aciklama="Henüz sepetine ürün eklemedin. Menülerimize göz at!">
      <AppButton to="/">Alışverişe başla</AppButton>
    </EmptyState>
    <div v-else class="duzen">
      <section class="liste">
        <CartItemRow
          v-for="s in sepet.items" :key="`${s.productId}-${s.variantId}`" :satir="s"
          @adet="n => sepet.adetDegistir(s, n)" @sil="sepet.cikar(s)"
        />
        <AppButton variant="metin" size="kucuk" class="temizle" @click="sepet.temizle()"><AppIcon name="cop" :size="18" /> Sepeti temizle</AppButton>
      </section>
      <CheckoutSummary>
        <AppButton block size="buyuk" @click="devam">Siparişi tamamla</AppButton>
        <AppButton block variant="cizgili" to="/">Alışverişe devam et</AppButton>
      </CheckoutSummary>
    </div>
  </div>
</template>

<style scoped>
.duzen { display: grid; grid-template-columns: 1fr 360px; gap: 26px; align-items: start; }
.liste { background: var(--kart); border-radius: var(--yaricap); padding: 6px 22px 16px; }
.temizle { margin-top: 12px; }
@media (max-width: 1024px) { .duzen { grid-template-columns: 1fr; } }
</style>
