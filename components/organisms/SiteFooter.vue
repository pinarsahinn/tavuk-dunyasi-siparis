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
      <p class="egitim"><span><strong>Eğitim projesidir.</strong><br>Gerçek sipariş alınmaz.</span></p>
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
/* Ölçüler gerçek siteden: üst bant 216px, alt bant 52px, yanlarda 80px boşluk */
.alt { margin-top: 60px; color: #fff; }
.ust {
  background: var(--bordo); min-height: 216px; padding: 0 80px;
  display: flex; align-items: center; justify-content: space-between; gap: 32px;
}
.sevilen { width: 180px; height: 141px; flex-shrink: 0; }
/* Geniş ekranda linkler yan yana (aralarında 48px), uzun olanlar iki satıra kırılır */
.linkler {
  list-style: none; margin: 0; padding: 0; flex: 1;
  display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 16px 48px;
}
.linkler li { max-width: 130px; text-align: center; }
.linkler a { font-family: var(--font-baslik); font-weight: 700; font-size: 18px; line-height: 20px; text-transform: uppercase; color: #fff; }
.linkler a:hover { text-decoration: underline; }
/* Gerçek sitede burada ETBİS karekodu var (resmî kayıt, kopyalanmadı) */
.egitim {
  width: 112px; height: 130px; flex-shrink: 0; margin: 0; display: grid; place-items: center; text-align: center;
  font-size: 12px; line-height: 1.4; border: 1px solid rgba(255, 255, 255, 0.6); border-radius: 8px; padding: 8px;
}
.telif {
  background: #630029; min-height: 52px; padding: 8px 80px;
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 16px; font-size: 12px;
}
.sosyal { justify-self: end; display: flex; gap: 12px; }
.sosyal a { display: flex; }
.sosyal a:hover { opacity: 0.8; }

/* Tablet: linkler alt alta (gerçek sitede 1024px'te böyle) */
@media (max-width: 1100px) {
  .ust, .telif { padding-left: 24px; padding-right: 24px; }
  .linkler { flex-direction: column; flex-wrap: nowrap; gap: 12px; }
  .linkler li { max-width: none; }
}
/* Telefon: her şey alt alta ve ortalı */
@media (max-width: 768px) {
  .ust { flex-direction: column; padding-top: 24px; padding-bottom: 24px; }
  .egitim { width: auto; height: auto; max-width: 240px; }
  .telif { grid-template-columns: 1fr; justify-items: center; text-align: center; padding-top: 16px; padding-bottom: 16px; }
  .sosyal { justify-self: center; }
}
</style>
