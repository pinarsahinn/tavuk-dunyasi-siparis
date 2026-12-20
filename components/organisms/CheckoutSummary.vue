<!-- ORGANISM: sepet/ödeme sayfalarının sağındaki sipariş özeti.
     Butonu slot ile alır (sepette "Siparişi tamamla", ödemede "Siparişi onayla"). -->
<script setup lang="ts">
import { UCRETSIZ_TESLIMAT_SINIRI } from "~/stores/cart";
const props = withDefaults(defineProps<{ urunleriGoster?: boolean; indirim?: number }>(), { urunleriGoster: false, indirim: 0 });
const sepet = useCartStore();
const genelToplam = computed(() => Math.max(0, sepet.toplam - props.indirim));
</script>

<template>
  <aside class="ozet">
    <h2>Sipariş Özeti</h2>
    <ul v-if="props.urunleriGoster" class="urunler">
      <li v-for="s in sepet.items" :key="`${s.productId}-${s.variantId}`">
        <span>{{ s.quantity }} × {{ s.name }}<small v-if="s.variantName"> ({{ s.variantName }})</small></span>
        <strong>{{ (s.unitPrice * s.quantity).toLocaleString("tr-TR") }} TL</strong>
      </li>
    </ul>
    <PriceRow etiket="Ara toplam" :tutar="sepet.araToplam" />
    <PriceRow etiket="Teslimat ücreti" :tutar="sepet.teslimatUcreti" ucretsiz-yazisi />
    <PriceRow v-if="props.indirim" etiket="İndirim" :tutar="props.indirim" eksi />
    <PriceRow etiket="Toplam" :tutar="genelToplam" vurgulu />
    <p v-if="sepet.teslimatUcreti > 0" class="not">{{ UCRETSIZ_TESLIMAT_SINIRI }} TL ve üzeri siparişlerde teslimat ücretsiz.</p>
    <div class="buton"><slot /></div>
  </aside>
</template>

<style scoped>
.ozet { background: var(--kart); border-radius: var(--yaricap); padding: 22px; position: sticky; top: 96px; }
h2 { font-size: 22px; margin-bottom: 12px; }
.urunler { list-style: none; padding: 0 0 10px; margin: 0 0 10px; border-bottom: 1px solid var(--cizgi); display: grid; gap: 8px; font-size: 13.5px; }
.urunler li { display: flex; justify-content: space-between; gap: 10px; }
small { color: var(--yazi-soluk); }
.not { font-size: 12.5px; color: var(--yazi-soluk); margin: 8px 0 0; }
.buton { margin-top: 16px; display: grid; gap: 10px; }
</style>
