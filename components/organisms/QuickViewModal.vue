<!-- ORGANISM: hızlı ürün önizleme penceresi (kartlardaki göz ikonu).
     Varyantlı ürünlerde "Sepete Ekle"ye basınca da açılır, seçim burada yapılır. -->
<script setup lang="ts">
const ui = useUiStore();
const { sepeteEkle } = useCart();

const varyantId = ref("");
const adet = ref(1);
const urun = computed(() => ui.hizliBakisUrunu);
watch(urun, u => { varyantId.value = u?.variants[0]?.id ?? ""; adet.value = 1; });

const secilen = computed(() => urun.value?.variants.find(v => v.id === varyantId.value) ?? null);
const fiyat = computed(() => (urun.value?.price ?? 0) + (secilen.value?.extraPrice ?? 0));

async function ekle() {
  if (!urun.value) return;
  // Pencereyi kapatmadan ÖNCE seçimleri kopyala: kapatınca ürün sıfırlanıyor,
  // "secilen" de onunla birlikte boşalır.
  const u = urun.value, varyant = secilen.value, n = adet.value;
  ui.modalKapat();
  await sepeteEkle(u, varyant, n);
}
</script>

<template>
  <ModalShell :acik="ui.modal === 'hizli-bakis' && !!urun" :baslik="urun?.name ?? ''" genis @kapat="ui.modalKapat()">
    <div v-if="urun" class="izgara">
      <AppImage :src="urun.images[0] ?? ''" :alt="urun.name" oran="4/3" />
      <div class="bilgi">
        <p class="aciklama">{{ urun.description }}</p>
        <div class="puan"><AppRating :value="urun.rating" /> {{ urun.rating }} ({{ urun.reviewCount }} değerlendirme)</div>
        <VariantSelector v-if="urun.variants.length" v-model="varyantId" :varyantlar="urun.variants" />
        <div class="alt">
          <AppPrice :value="fiyat * adet" />
          <QuantitySelector v-model="adet" />
        </div>
        <AppButton block size="buyuk" @click="ekle">Sepete Ekle</AppButton>
        <AppButton variant="metin" :to="`/urun/${urun.slug}`" @click="ui.modalKapat()">Ürün detayına git</AppButton>
      </div>
    </div>
  </ModalShell>
</template>

<style scoped>
.izgara { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
.izgara :deep(.gorsel) { border-radius: 14px; }
.bilgi { display: flex; flex-direction: column; gap: 14px; }
.aciklama { margin: 0; color: var(--bordo); }
.puan { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--yazi-soluk); }
.alt { display: flex; justify-content: space-between; align-items: center; }
@media (max-width: 640px) { .izgara { grid-template-columns: 1fr; } }
</style>
