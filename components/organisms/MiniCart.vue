<!-- ORGANISM: sağdan açılan mini sepet çekmecesi (header'daki sepet ikonu açar). -->
<script setup lang="ts">
import { UCRETSIZ_TESLIMAT_SINIRI } from "~/stores/cart";
const ui = useUiStore();
const sepet = useCartStore();
const kalan = computed(() => Math.max(0, UCRETSIZ_TESLIMAT_SINIRI - sepet.araToplam));
const kapat = () => ui.drawerKapat();
</script>

<template>
  <DrawerShell :acik="ui.drawer === 'mini-sepet'" :baslik="`Sepetim (${sepet.adet})`" @kapat="kapat">
    <EmptyState v-if="sepet.bosMu" ikon="sepet" baslik="Sepetin boş" aciklama="Lezzetli ürünlerimize göz at.">
      <AppButton to="/" @click="kapat">Alışverişe başla</AppButton>
    </EmptyState>
    <template v-else>
      <p v-if="kalan > 0" class="ucretsiz">Ücretsiz teslimat için <strong>{{ kalan.toFixed(0) }} TL</strong> daha ekle.</p>
      <p v-else class="ucretsiz tamam">Teslimat ücretsiz!</p>
      <CartItemRow
        v-for="s in sepet.items" :key="`${s.productId}-${s.variantId}`" :satir="s" kucuk
        @adet="n => sepet.adetDegistir(s, n)" @sil="sepet.cikar(s)"
      />
    </template>
    <template v-if="!sepet.bosMu" #alt>
      <PriceRow etiket="Ara toplam" :tutar="sepet.araToplam" />
      <PriceRow etiket="Teslimat" :tutar="sepet.teslimatUcreti" ucretsiz-yazisi />
      <PriceRow etiket="Toplam" :tutar="sepet.toplam" vurgulu />
      <div class="butonlar">
        <AppButton variant="cizgili" to="/sepet" @click="kapat">Sepete git</AppButton>
        <AppButton to="/odeme/adres" @click="kapat">Siparişi tamamla</AppButton>
      </div>
    </template>
  </DrawerShell>
</template>

<style scoped>
.ucretsiz { margin: 14px 0 4px; padding: 10px 12px; border-radius: 10px; background: var(--uyari-zemin); font-size: 13.5px; }
.tamam { background: var(--basari-zemin); color: var(--yesil); font-weight: 700; }
.butonlar { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px; }
</style>
