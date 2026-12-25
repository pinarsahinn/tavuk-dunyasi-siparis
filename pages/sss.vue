<!-- SAYFA: Sıkça Sorulan Sorular (/sss)  ·  Render: SSG -->
<script setup lang="ts">
useSayfaSeo("Sıkça Sorulan Sorular", "Online sipariş, teslimat, ödeme ve üyelik hakkında sık sorulan sorular.");
const SORULAR = [
  { s: "Minimum sipariş tutarı var mı?", c: "Hayır. Ancak 750 TL ve üzeri siparişlerde teslimat ücretsizdir; altındaki siparişlerde 49,90 TL teslimat ücreti eklenir." },
  { s: "Siparişim ne kadar sürede gelir?", c: "Adrese teslim siparişler ortalama 30–45 dakika içinde teslim edilir. Gel-al seçeneğinde siparişin hazır olduğunda şubeden alabilirsin." },
  { s: "Hangi ödeme yöntemleri var?", c: "Online kredi/banka kartı, kapıda kart ve kapıda nakit ödeme seçenekleri bulunur." },
  { s: "Üye olmadan sipariş verebilir miyim?", c: "Sepete üye olmadan ürün ekleyebilirsin; siparişi tamamlamak için giriş yapman gerekir. Giriş yaptığında sepetin korunur." },
  { s: "Siparişimi nasıl takip ederim?", c: "Hesabım > Siparişlerim sayfasından siparişinin durumunu görebilirsin." },
  { s: "Ürünlere nasıl yorum yazarım?", c: "Ürün sayfasının altındaki Değerlendirmeler bölümünden puan verip yorum yazabilirsin. Yorumların Hesabım > Yorumlarım sayfasında listelenir." }
];
const acik = ref<number | null>(0);
</script>

<template>
  <StaticPage baslik="Sıkça Sorulan Sorular">
    <div class="sorular">
      <div v-for="(x, i) in SORULAR" :key="i" class="soru">
        <button type="button" :aria-expanded="acik === i" :aria-controls="`cevap-${i}`" @click="acik = acik === i ? null : i">
          {{ x.s }} <AppIcon name="asagi" :class="{ dondu: acik === i }" />
        </button>
        <p v-show="acik === i" :id="`cevap-${i}`">{{ x.c }}</p>
      </div>
    </div>
  </StaticPage>
</template>

<style scoped>
.sorular { display: grid; gap: 10px; }
.soru { border: 1px solid var(--cizgi); border-radius: 12px; background: var(--yuzey); }
button { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 14px 16px; border: 0; background: none; font: inherit; font-weight: 700; color: var(--vurgu); text-align: left; }
button svg { transition: transform 0.2s; flex-shrink: 0; }
.dondu { transform: rotate(180deg); }
p { margin: 0; padding: 0 16px 14px; }
</style>
