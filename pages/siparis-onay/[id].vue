<!-- SAYFA: Sipariş onayı (/siparis-onay/abc123)  ·  Render: CSR  ·  Dinamik rota -->
<script setup lang="ts">
definePageMeta({ middleware: "auth" });
useSayfaSeo("Siparişin Alındı", "Sipariş onayı");

const route = useRoute();
const hesap = useAccountStore();
const yukleniyor = ref(true);
onMounted(async () => {
  if (!hesap.siparisler.length) await hesap.siparisleriYukle();
  yukleniyor.value = false;
});
const siparis = computed(() => hesap.siparisler.find(s => s.id === route.params.id) ?? null);
</script>

<template>
  <div class="kapsayici">
    <div v-if="yukleniyor" class="yukleme-alani"><AppSpinner :size="40" /></div>
    <EmptyState v-else-if="!siparis" ikon="sepet" baslik="Sipariş bulunamadı" aciklama="Bu siparişi göremiyoruz. Siparişlerim sayfasından kontrol edebilirsin.">
      <AppButton to="/hesabim/siparislerim">Siparişlerim</AppButton>
    </EmptyState>
    <section v-else class="onay">
      <span class="tik"><AppIcon name="onay" :size="44" /></span>
      <h1>Siparişin alındı!</h1>
      <p>Sipariş numaran <strong>#{{ siparis.id.slice(0, 8).toUpperCase() }}</strong>. {{ siparis.deliveryType === "gel-al" ? "Hazır olunca şubeden alabilirsin." : "Tahmini teslimat 30–45 dakika." }}</p>
      <div class="ozet">
        <PriceRow v-for="s in siparis.items" :key="`${s.productId}-${s.variantId}`" :etiket="`${s.quantity} × ${s.name}`" :tutar="s.unitPrice * s.quantity" />
        <PriceRow etiket="Teslimat" :tutar="siparis.deliveryFee" ucretsiz-yazisi />
        <PriceRow v-if="siparis.discount" etiket="İndirim" :tutar="siparis.discount" eksi />
        <PriceRow etiket="Toplam" :tutar="siparis.total" vurgulu />
      </div>
      <div class="butonlar">
        <AppButton variant="cizgili" :to="`/hesabim/siparislerim/${siparis.id}`">Sipariş detayı</AppButton>
        <AppButton to="/">Alışverişe devam et</AppButton>
      </div>
    </section>
  </div>
</template>

<style scoped>
.yukleme-alani { display: grid; place-items: center; padding: 80px; }
.onay { max-width: 560px; margin: 40px auto; background: var(--kart); border-radius: 24px; padding: 36px; text-align: center; }
.tik { width: 86px; height: 86px; margin: 0 auto 14px; border-radius: 50%; background: var(--yesil); color: #fff; display: grid; place-items: center; }
h1 { font-size: 36px; }
.ozet { text-align: left; margin: 22px 0; }
.butonlar { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }
</style>
