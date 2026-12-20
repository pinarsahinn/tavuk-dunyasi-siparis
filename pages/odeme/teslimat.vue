<!-- SAYFA: Ödeme 2. adım — Teslimat (/odeme/teslimat)  ·  Render: CSR -->
<script setup lang="ts">
definePageMeta({ layout: "checkout", middleware: ["auth", "cart-not-empty"], adim: 1 });
useSayfaSeo("Teslimat Seçenekleri", "Adrese teslim ya da gel-al seçin.");

const odeme = useCheckoutStore();
onMounted(() => { if (!odeme.seciliAdres) navigateTo("/odeme/adres"); });
</script>

<template>
  <div class="duzen">
    <section class="kutu">
      <h1>Teslimat</h1>
      <p v-if="odeme.seciliAdres" class="adres"><AppIcon name="konum" :size="18" /> {{ odeme.seciliAdres.title }}: {{ odeme.seciliAdres.neighborhood }}, {{ odeme.seciliAdres.district }} / {{ odeme.seciliAdres.city }}</p>
      <div class="secenekler">
        <AppRadio v-model="odeme.teslimat" value="adrese-teslim" name="teslimat">
          <strong>Adrese teslim</strong><br><small>Tahmini 30–45 dakika</small>
        </AppRadio>
        <AppRadio v-model="odeme.teslimat" value="gel-al" name="teslimat">
          <strong>Gel-al</strong><br><small>Siparişini en yakın şubeden kendin al, teslimat ücreti yok</small>
        </AppRadio>
      </div>
      <FormField etiket="Sipariş notu" alan-id="siparis-notu" ipucu="Ör. zili çalmayın, kapıya bırakın (isteğe bağlı)">
        <AppTextarea id="siparis-notu" v-model="odeme.not" :rows="3" :maxlength="200" />
      </FormField>
    </section>
    <CheckoutSummary urunleri-goster :indirim="odeme.teslimat === 'gel-al' ? useCartStore().teslimatUcreti : 0">
      <AppButton block size="buyuk" to="/odeme/odeme">Ödeme adımına geç</AppButton>
      <AppButton block variant="metin" to="/odeme/adres">← Adrese dön</AppButton>
    </CheckoutSummary>
  </div>
</template>

<style scoped>
.duzen { display: grid; grid-template-columns: 1fr 360px; gap: 26px; align-items: start; }
.kutu { background: var(--kart); border-radius: var(--yaricap); padding: 22px; }
h1 { font-size: 28px; margin-bottom: 12px; }
.adres { display: flex; gap: 6px; align-items: center; color: var(--yazi-soluk); margin: 0 0 18px; }
.secenekler { display: grid; gap: 12px; margin-bottom: 22px; }
small { color: var(--yazi-soluk); }
@media (max-width: 1024px) { .duzen { grid-template-columns: 1fr; } }
</style>
