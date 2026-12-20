<!-- SAYFA: Hakkımızda (/hakkimizda)  ·  Render: SSG (build sırasında HTML'e çevrilir) -->
<script setup lang="ts">
useSayfaSeo("Hakkımızda", "Tavuk Dünyası Online Sipariş klonu hakkında: proje amacı ve kapsamı.");
</script>

<template>
  <StaticPage baslik="Hakkımızda">
    <p>Bu site, Web Programlama dersi dönem projesi olarak hazırlanmış bir <strong>eğitim amaçlı klondur</strong>. Tavuk Dünyası'nın online sipariş deneyimi örnek alınarak, aynı akış (ürünleri keşfet → sepete ekle → adres, teslimat, ödeme → sipariş takibi) sıfırdan yeniden kurgulanmıştır.</p>
    <h2>Neler var?</h2>
    <ul>
      <li>10 kategori, 8 marka ve 100'den fazla ürün içeren bir katalog</li>
      <li>Filtreleme, sıralama ve sayfalama</li>
      <li>Üyelik, adres defteri, favoriler, ürün yorumları ve sipariş geçmişi</li>
    </ul>
    <h2>Önemli not</h2>
    <p>Bu sitede gerçek sipariş alınmaz, ödeme yapılmaz. Görseller ve metinler proje için özel olarak hazırlanmıştır; markanın resmi içerikleri kullanılmamıştır.</p>
  </StaticPage>
</template>
