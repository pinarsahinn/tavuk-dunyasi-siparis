<!-- SAYFA: Gizlilik Politikası (/gizlilik-politikasi)  ·  Render: SSG -->
<script setup lang="ts">
useSayfaSeo("Gizlilik Politikası", "Kişisel verilerin nasıl işlendiği ve saklandığı hakkında bilgilendirme.");
</script>

<template>
  <StaticPage baslik="Gizlilik Politikası" guncelleme="20 Aralık 2026">
    <p>Bu metin eğitim projesi için hazırlanmış örnek bir metindir ve hukuki bağlayıcılığı yoktur.</p>
    <h2>Hangi verileri topluyoruz?</h2>
    <p>Üyelik sırasında ad, soyad, e-posta ve telefon; sipariş sırasında teslimat adresi bilgileri alınır. Kart bilgileri hiçbir şekilde saklanmaz.</p>
    <h2>Veriler nerede saklanır?</h2>
    <p>Hesap bilgileri Firebase Authentication'da, profil, adres, favori, sepet, sipariş ve yorum kayıtları Firestore'da tutulur. Firebase yapılandırılmamışsa (demo modu) bu kayıtlar yalnızca tarayıcının yerel deposunda kalır.</p>
    <h2>Kimler erişebilir?</h2>
    <p>Firestore güvenlik kuralları gereği her kullanıcı yalnızca kendi kayıtlarını okuyup değiştirebilir. Ürün yorumları herkese açıktır.</p>
    <h2>Haklarınız</h2>
    <p>Profil bilgilerinizi Hesabım sayfasından güncelleyebilir, adreslerinizi ve yorumlarınızı silebilirsiniz.</p>
  </StaticPage>
</template>
