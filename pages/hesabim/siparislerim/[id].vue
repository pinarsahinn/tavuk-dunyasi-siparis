<!-- SAYFA: Sipariş detayı (/hesabim/siparislerim/abc123)  ·  Render: CSR  ·  Dinamik + iç içe rota -->
<script setup lang="ts">
import type { OrderStatus } from "~/types";
useSayfaSeo("Sipariş Detayı", "Sipariş detayı");
const route = useRoute();
const hesap = useAccountStore();
const yukleniyor = ref(true);
onMounted(async () => { if (!hesap.siparisler.length) await hesap.siparisleriYukle(); yukleniyor.value = false; });
const s = computed(() => hesap.siparisler.find(x => x.id === route.params.id) ?? null);

const ADIMLAR: OrderStatus[] = ["alindi", "hazirlaniyor", "yolda", "teslim-edildi"];
const ODEME = { kart: "Online kart", "kapida-kart": "Kapıda kart", "kapida-nakit": "Kapıda nakit" } as const;
</script>

<template>
  <div>
    <NuxtLink to="/hesabim/siparislerim" class="geri">← Siparişlerim</NuxtLink>
    <AppSpinner v-if="yukleniyor" />
    <EmptyState v-else-if="!s" ikon="sepet" baslik="Sipariş bulunamadı" />
    <template v-else>
      <h1>Sipariş #{{ s.id.slice(0, 8).toUpperCase() }}</h1>
      <StepIndicator v-if="s.status !== 'iptal'" :adimlar="['Alındı', 'Hazırlanıyor', 'Yolda', 'Teslim edildi']" :aktif="ADIMLAR.indexOf(s.status)" />
      <div class="izgara">
        <section>
          <h2>Ürünler</h2>
          <PriceRow v-for="i in s.items" :key="`${i.productId}-${i.variantId}`" :etiket="`${i.quantity} × ${i.name}${i.variantName ? ' (' + i.variantName + ')' : ''}`" :tutar="i.unitPrice * i.quantity" />
          <PriceRow etiket="Ara toplam" :tutar="s.subtotal" />
          <PriceRow etiket="Teslimat" :tutar="s.deliveryFee" ucretsiz-yazisi />
          <PriceRow v-if="s.discount" etiket="İndirim" :tutar="s.discount" eksi />
          <PriceRow etiket="Toplam" :tutar="s.total" vurgulu />
        </section>
        <section>
          <h2>Teslimat</h2>
          <p><strong>{{ s.deliveryType === "gel-al" ? "Gel-al" : "Adrese teslim" }}</strong></p>
          <p>{{ s.address.fullName }} · {{ s.address.phone }}<br>{{ s.address.neighborhood }}, {{ s.address.line }}<br>{{ s.address.district }} / {{ s.address.city }}</p>
          <p>Ödeme: {{ ODEME[s.paymentMethod] }}</p>
          <p v-if="s.note">Not: {{ s.note }}</p>
        </section>
      </div>
    </template>
  </div>
</template>

<style scoped>
.geri { color: var(--vurgu); font-weight: 700; display: inline-block; margin-bottom: 12px; }
.izgara { display: grid; grid-template-columns: 1.3fr 1fr; gap: 26px; margin-top: 24px; }
h2 { font-size: 21px; margin-bottom: 10px; }
section p { margin: 0 0 10px; font-size: 14.5px; line-height: 1.5; }
@media (max-width: 1024px) { .izgara { grid-template-columns: 1fr; } }
</style>
