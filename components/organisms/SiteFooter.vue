<!-- ORGANISM: sitenin alt kısmı. Bilgilendirme sayfalarının linkleri burada. -->
<script setup lang="ts">
const catalog = useCatalogStore();
const yil = new Date().getFullYear();
</script>

<template>
  <footer class="alt">
    <div class="kapsayici izgara">
      <div>
        <AppLogo :yukseklik="40" />
        <p class="not">Bu site Web Programlama dersi için hazırlanmış bir eğitim projesidir. Gerçek sipariş alınmaz.</p>
      </div>
      <div>
        <h3>Lezzetler</h3>
        <ul><li v-for="k in catalog.categories.slice(0, 6)" :key="k.id"><NuxtLink :to="`/kategori/${k.slug}`">{{ k.name }}</NuxtLink></li></ul>
      </div>
      <div>
        <h3>Kurumsal</h3>
        <ul>
          <li><NuxtLink to="/hakkimizda">Hakkımızda</NuxtLink></li>
          <li><NuxtLink to="/subeler">Şubelerimiz</NuxtLink></li>
          <li><NuxtLink to="/kampanyalar">Kampanyalar</NuxtLink></li>
          <li><NuxtLink to="/iletisim">İletişim</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h3>Yardım</h3>
        <ul>
          <li><NuxtLink to="/sss">Sıkça Sorulan Sorular</NuxtLink></li>
          <li><NuxtLink to="/iade-ve-degisim">İade ve Değişim</NuxtLink></li>
          <li><NuxtLink to="/gizlilik-politikasi">Gizlilik Politikası</NuxtLink></li>
          <li><NuxtLink to="/kullanim-kosullari">Kullanım Koşulları</NuxtLink></li>
        </ul>
      </div>
    </div>
    <div class="kapsayici telif">© {{ yil }} Tavuk Dünyası Online Sipariş klonu · Eğitim amaçlıdır</div>
  </footer>
</template>

<style scoped>
.alt { background: var(--bordo); color: #fff; margin-top: 60px; padding: 44px 0 20px; }
.izgara { display: grid; grid-template-columns: 1.4fr repeat(3, 1fr); gap: 28px; }
.izgara :deep(img) { filter: brightness(0) invert(1); }
h3 { color: #fff; font-size: 18px; margin-bottom: 12px; }
ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
a { opacity: 0.85; font-size: 14px; }
a:hover { opacity: 1; text-decoration: underline; }
.not { font-size: 13px; opacity: 0.8; max-width: 280px; line-height: 1.5; }
.telif { border-top: 1px solid rgba(255, 255, 255, 0.2); margin-top: 28px; padding-top: 16px; font-size: 13px; opacity: 0.8; }
@media (max-width: 1024px) { .izgara { grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px) { .izgara { grid-template-columns: 1fr; } }
</style>
