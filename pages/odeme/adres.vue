<!-- SAYFA: Ödeme 1. adım — Adres seçimi (/odeme/adres)  ·  Render: CSR
     middleware: giriş yapılmış ve sepet dolu olmalı -->
<script setup lang="ts">
definePageMeta({ layout: "checkout", middleware: ["auth", "cart-not-empty"], adim: 0 });
useSayfaSeo("Teslimat Adresi", "Siparişin gönderileceği adresi seçin.");

const hesap = useAccountStore();
const odeme = useCheckoutStore();
const ui = useUiStore();
const toast = useToast();
const yukleniyor = ref(true);

onMounted(async () => {
  await hesap.adresleriYukle();
  if (!odeme.adresId) odeme.adresId = hesap.varsayilanAdres?.id ?? "";
  yukleniyor.value = false;
});
watch(() => hesap.adresler.length, () => { if (!odeme.adresId) odeme.adresId = hesap.varsayilanAdres?.id ?? ""; });

const yeniAdres = () => { hesap.adresDuzenlenen = null; ui.modalAc("adres"); };
const duzenle = (id: string) => { hesap.adresDuzenlenen = hesap.adresler.find(a => a.id === id) ?? null; ui.modalAc("adres"); };
function devam() {
  if (!odeme.seciliAdres) { toast.hata("Devam etmek için bir adres seçin."); return; }
  navigateTo("/odeme/teslimat");
}
</script>

<template>
  <div class="duzen">
    <section class="kutu">
      <div class="ust"><h1>Teslimat adresi</h1><AppButton variant="cizgili" size="kucuk" @click="yeniAdres"><AppIcon name="arti" :size="18" /> Yeni adres</AppButton></div>
      <AppSpinner v-if="yukleniyor" />
      <EmptyState v-else-if="hesap.adresler.length === 0" ikon="konum" baslik="Kayıtlı adresin yok" aciklama="Siparişin gelmesi için bir adres ekle.">
        <AppButton @click="yeniAdres">Adres ekle</AppButton>
      </EmptyState>
      <div v-else class="adresler">
        <AddressCard
          v-for="a in hesap.adresler" :key="a.id" :adres="a" secilebilir :secili="a.id === odeme.adresId"
          @sec="odeme.adresId = a.id" @duzenle="duzenle(a.id)" @sil="hesap.adresSil(a.id)"
        />
      </div>
    </section>
    <CheckoutSummary urunleri-goster>
      <AppButton block size="buyuk" @click="devam">Teslimat adımına geç</AppButton>
      <AppButton block variant="metin" to="/sepet">← Sepete dön</AppButton>
    </CheckoutSummary>
  </div>
</template>

<style scoped>
.duzen { display: grid; grid-template-columns: 1fr 360px; gap: 26px; align-items: start; }
.kutu { background: var(--kart); border-radius: var(--yaricap); padding: 22px; }
.ust { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 16px; }
h1 { font-size: 28px; }
.adresler { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
@media (max-width: 1024px) { .duzen { grid-template-columns: 1fr; } }
@media (max-width: 640px) { .adresler { grid-template-columns: 1fr; } }
</style>
