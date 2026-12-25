<!-- SAYFA: Ödeme 3. adım — Ödeme (/odeme/odeme)  ·  Render: CSR
     Kart formu doğrulanır ama kart bilgisi HİÇBİR YERE gönderilmez/kaydedilmez
     (eğitim projesi: gerçek ödeme yok). Sipariş Firestore "orders" koleksiyonuna yazılır. -->
<script setup lang="ts">
import type { Order } from "~/types";
definePageMeta({ layout: "checkout", middleware: ["auth", "cart-not-empty"], adim: 2 });
useSayfaSeo("Ödeme", "Ödeme yöntemini seçin ve siparişi onaylayın.");

const odeme = useCheckoutStore();
const sepet = useCartStore();
const hesap = useAccountStore();
const auth = useAuthStore();
const toast = useToast();
onMounted(() => { if (!odeme.seciliAdres) navigateTo("/odeme/adres"); });

const kart = reactive({ ad: "", numara: "", sonKullanma: "", cvv: "", sozlesme: false });
const { hatalar, dogrula, alanDogrula } = useFormValidation(kart, {
  ad: [kurallar.zorunlu("Kart üzerindeki adı girin."), kurallar.sadeceHarf()],
  numara: [kurallar.zorunlu("Kart numarasını girin."), kurallar.kartNumarasi()],
  sonKullanma: [kurallar.zorunlu("Son kullanma tarihini girin."), kurallar.sonKullanma()],
  cvv: [kurallar.zorunlu("CVV girin."), kurallar.cvv()],
  sozlesme: [(d: unknown) => (d === true ? null : "Devam etmek için sözleşmeyi onaylayın.")]
});
const sozlesmeHatasi = ref("");

// Kart numarasını 4'lü gruplar halinde göster: 1234 5678 ...
watch(() => kart.numara, v => {
  const temiz = v.replace(/\D/g, "").slice(0, 16);
  const bicimli = temiz.replace(/(\d{4})(?=\d)/g, "$1 ");
  if (bicimli !== v) kart.numara = bicimli;
});
watch(() => kart.sonKullanma, v => {
  const t = v.replace(/\D/g, "").slice(0, 4);
  const b = t.length > 2 ? `${t.slice(0, 2)}/${t.slice(2)}` : t;
  if (b !== v) kart.sonKullanma = b;
});

const indirim = computed(() => (odeme.teslimat === "gel-al" ? sepet.teslimatUcreti : 0));
const gonderiliyor = ref(false);

async function onayla() {
  sozlesmeHatasi.value = "";
  if (odeme.odemeYontemi === "kart") {
    if (!dogrula()) return;
  } else if (!kart.sozlesme) {
    sozlesmeHatasi.value = "Devam etmek için sözleşmeyi onaylayın.";
    return;
  }
  if (!auth.user || !odeme.seciliAdres) return;
  gonderiliyor.value = true;
  try {
    const siparis: Omit<Order, "id"> = {
      userId: auth.user.uid,
      items: sepet.items.map(s => ({ ...s })),
      address: { ...odeme.seciliAdres },
      deliveryType: odeme.teslimat,
      paymentMethod: odeme.odemeYontemi,
      note: odeme.not.trim(),
      subtotal: sepet.araToplam,
      deliveryFee: sepet.teslimatUcreti,
      discount: indirim.value,
      total: Math.max(0, sepet.toplam - indirim.value),
      status: "alindi",
      createdAt: new Date().toISOString()
    };
    const id = await hesap.siparisVer(siparis);
    await sepet.temizle();
    odeme.sifirla();
    await navigateTo(`/siparis-onay/${id}`);
  } catch {
    toast.hata("Sipariş oluşturulamadı. Tekrar deneyin.");
  } finally {
    gonderiliyor.value = false;
  }
}
</script>

<template>
  <div class="duzen">
    <section class="kutu">
      <h1>Ödeme</h1>
      <div class="yontemler">
        <AppRadio v-model="odeme.odemeYontemi" value="kart" name="odeme">Kredi / banka kartı (online)</AppRadio>
        <AppRadio v-model="odeme.odemeYontemi" value="kapida-kart" name="odeme">Kapıda kart ile ödeme</AppRadio>
        <AppRadio v-model="odeme.odemeYontemi" value="kapida-nakit" name="odeme">Kapıda nakit ödeme</AppRadio>
      </div>

      <form id="odeme-formu" novalidate @submit.prevent="onayla">
        <div v-if="odeme.odemeYontemi === 'kart'" class="kart-formu">
          <p class="uyari">Bu bir eğitim projesidir: gerçek kart bilgisi girmeyin. Kart bilgileri hiçbir yere gönderilmez ve kaydedilmez. Deneme için 4111 1111 1111 1111 kullanabilirsiniz.</p>
          <FormField etiket="Kart üzerindeki ad" alan-id="kart-ad" :hata="hatalar.ad" zorunlu>
            <AppInput id="kart-ad" v-model="kart.ad" autocomplete="off" :hata="!!hatalar.ad" @blur="alanDogrula('ad')" />
          </FormField>
          <FormField etiket="Kart numarası" alan-id="kart-no" :hata="hatalar.numara" zorunlu>
            <AppInput id="kart-no" v-model="kart.numara" autocomplete="off" placeholder="0000 0000 0000 0000" :maxlength="19" :hata="!!hatalar.numara" @blur="alanDogrula('numara')" />
          </FormField>
          <div class="iki">
            <FormField etiket="Son kullanma (AA/YY)" alan-id="kart-skt" :hata="hatalar.sonKullanma" zorunlu>
              <AppInput id="kart-skt" v-model="kart.sonKullanma" autocomplete="off" placeholder="12/28" :maxlength="5" :hata="!!hatalar.sonKullanma" @blur="alanDogrula('sonKullanma')" />
            </FormField>
            <FormField etiket="CVV" alan-id="kart-cvv" :hata="hatalar.cvv" zorunlu>
              <AppInput id="kart-cvv" v-model="kart.cvv" type="password" autocomplete="off" placeholder="•••" :maxlength="3" :hata="!!hatalar.cvv" @blur="alanDogrula('cvv')" />
            </FormField>
          </div>
        </div>
        <AppCheckbox v-model="kart.sozlesme"><NuxtLink to="/kullanim-kosullari" target="_blank">Mesafeli satış sözleşmesini</NuxtLink> okudum, onaylıyorum.</AppCheckbox>
        <p v-if="hatalar.sozlesme || sozlesmeHatasi" class="hata">{{ hatalar.sozlesme || sozlesmeHatasi }}</p>
      </form>
    </section>
    <CheckoutSummary urunleri-goster :indirim="indirim">
      <AppButton block size="buyuk" type="submit" form="odeme-formu" :loading="gonderiliyor">Siparişi onayla</AppButton>
      <AppButton block variant="metin" to="/odeme/teslimat">← Teslimata dön</AppButton>
    </CheckoutSummary>
  </div>
</template>

<style scoped>
.duzen { display: grid; grid-template-columns: 1fr 360px; gap: 26px; align-items: start; }
.kutu { background: var(--kart); border-radius: var(--yaricap); padding: 22px; }
h1 { font-size: 28px; margin-bottom: 14px; }
.yontemler { display: grid; gap: 10px; margin-bottom: 20px; }
.kart-formu { border-top: 1px solid var(--cizgi); padding-top: 16px; margin-bottom: 10px; }
.uyari { background: var(--uyari-zemin); border-radius: 10px; padding: 10px 12px; font-size: 13px; margin: 0 0 16px; }
.iki { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16px; }
.hata { color: var(--kirmizi); font-size: 13px; margin: 6px 0 0; }
a { color: var(--vurgu); text-decoration: underline; }
@media (max-width: 1024px) { .duzen { grid-template-columns: 1fr; } }
</style>
