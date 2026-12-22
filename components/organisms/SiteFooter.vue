<!-- ORGANISM: sitenin alt kısmı (gerçek sitedeki gibi).
     Üst bant (bordo): solda "En Sevilen" resmi, ortada büyük harfli bilgilendirme linkleri, sağda eğitim notu.
     Alt bant (koyu bordo): telif yazısı, telefon resmi, sosyal medya ikonları.
     Store kullanmaz; linkler sabit. -->
<script setup lang="ts">
const LINKLER: { ad: string; yol: string }[] = [
  { ad: "Hakkımızda", yol: "/hakkimizda" },
  { ad: "Gizlilik", yol: "/gizlilik-politikasi" },
  { ad: "Kullanım Koşulları", yol: "/kullanim-kosullari" },
  { ad: "İade ve Değişim", yol: "/iade-ve-degisim" },
  { ad: "İşlem Rehberi", yol: "/sss" },
  { ad: "Şubelerimiz", yol: "/subeler" },
  { ad: "İletişim", yol: "/iletisim" }
];

const SOSYAL: { ad: string; resim: string; adres: string }[] = [
  { ad: "Facebook", resim: "facebook", adres: "https://www.facebook.com/TavukDunyasi/" },
  { ad: "X (Twitter)", resim: "twitter", adres: "https://twitter.com/tavuk_dunyasi" },
  { ad: "Instagram", resim: "instagram", adres: "https://www.instagram.com/tavukdunyasi/" },
  { ad: "YouTube", resim: "youtube", adres: "https://www.youtube.com/channel/UC8sFxmqfHFuP6LXOtR6P2iQ" }
];

const yil = new Date().getFullYear();
</script>

<template>
  <footer class="alt">
    <div class="ust">
      <img class="sevilen" src="/img/footer/en-sevilen.webp" width="180" height="141" alt="Türkiye'nin en sevilen tavuk restoran zinciri" loading="lazy">
      <ul class="linkler">
        <li v-for="l in LINKLER" :key="l.yol"><NuxtLink :to="l.yol">{{ l.ad }}</NuxtLink></li>
      </ul>
      <p class="egitim">Bu site Web Programlama dersi için hazırlanmış bir <strong>eğitim projesidir.</strong> Gerçek sipariş alınmaz.</p>
    </div>
    <div class="telif">
      <span>© {{ yil }} Tavuk Dünyası Online Sipariş klonu · Eğitim amaçlıdır.</span>
      <img src="/img/footer/telefon.png" width="133" height="36" alt="Telefon: 444 88 50" loading="lazy">
      <div class="sosyal">
        <a v-for="s in SOSYAL" :key="s.ad" :href="s.adres" target="_blank" rel="noopener noreferrer" :aria-label="s.ad">
          <img :src="`/img/footer/${s.resim}.svg`" width="24" height="24" alt="">
        </a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.alt { margin-top: 60px; color: #fff; }
.ust {
  background: var(--bordo);
  min-height: 216px;
  padding: 8px 80px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
}
.linkler { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; justify-items: center; }
.linkler a { font-family: var(--font-baslik); font-weight: 700; font-size: 18px; line-height: 20px; text-transform: uppercase; color: #fff; }
.linkler a:hover { text-decoration: underline; }
.egitim { justify-self: end; max-width: 200px; margin: 0; font-size: 13px; line-height: 1.5; border: 1px solid rgba(255, 255, 255, 0.5); border-radius: 12px; padding: 12px 14px; }
.telif {
  background: #630029;
  min-height: 52px;
  padding: 8px 80px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  font-size: 12px;
}
.sosyal { justify-self: end; display: flex; gap: 12px; }
.sosyal a { display: flex; }
.sosyal a:hover { opacity: 0.8; }

/* Tablet: kenar boşlukları küçülür */
@media (max-width: 1024px) {
  .ust, .telif { padding-left: 24px; padding-right: 24px; }
}
/* Telefon: her şey alt alta ve ortalı */
@media (max-width: 768px) {
  .ust, .telif { grid-template-columns: 1fr; justify-items: center; text-align: center; padding-top: 24px; padding-bottom: 24px; }
  .egitim, .sosyal { justify-self: center; }
}
</style>
