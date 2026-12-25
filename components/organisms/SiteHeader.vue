<!-- ORGANISM: sitenin üst kısmı (logo, arama, Giriş Yap / Üye Ol, sepet, menü).
     Gerçek sitedeki gibi: bordo zemin + beyaz logo. Ana sayfada (geniş ekranda) zemin şeffaf olur
     ve başlık slider'ın ÜSTÜNE biner.
     Kullanıcı ve sepet bilgisi tarayıcıda bilindiği için o kısımlar <ClientOnly> içinde:
     böylece sunucudaki HTML ile tarayıcıdaki aynı olur (hidrasyon hatası olmaz). -->
<script setup lang="ts">
const auth = useAuthStore();
const sepet = useCartStore();
const ui = useUiStore();
const route = useRoute();
// Adres hem sunucuda hem tarayıcıda aynı olduğu için hidrasyon sorunu çıkarmaz
const anaSayfa = computed(() => route.path === "/");
</script>

<template>
  <header class="baslik" :class="{ seffaf: anaSayfa }">
    <div class="ic">
      <NuxtLink to="/" class="logo" aria-label="Ana sayfa"><AppLogo beyaz :yukseklik="74" /></NuxtLink>

      <div class="arama-yeri"><HeaderSearch /></div>

      <div class="sag">
        <ClientOnly>
          <template v-if="auth.girisli">
            <NuxtLink to="/hesabim" class="hesap">
              <AppIcon name="kullanici" /> <span>{{ auth.user?.firstName || "Hesabım" }}</span>
            </NuxtLink>
          </template>
          <template v-else>
            <AppButton variant="ikincil" to="/uye-girisi" class="masaustu giris">Giriş Yap</AppButton>
            <AppButton :variant="anaSayfa ? 'birincil' : 'metin'" to="/kayit-ol" class="masaustu uye">Üye Ol</AppButton>
          </template>
          <!-- Gerçek sitede giriş yapmadan sepet butonu görünmez; biz sepette ürün varsa da gösteriyoruz -->
          <AppIconButton v-if="auth.girisli || sepet.adet > 0" etiket="Sepeti aç" class="sepet" :class="{ misafir: !auth.girisli }" @click="ui.drawerAc('mini-sepet')">
            <AppIcon name="sepet" />
            <AppBadge v-if="sepet.adet > 0" class="rozet">{{ sepet.adet }}</AppBadge>
          </AppIconButton>
        </ClientOnly>
        <AppIconButton etiket="Menüyü aç" class="hamburger" @click="ui.drawerAc('mobil-menu')"><AppIcon name="menu" :size="28" /></AppIconButton>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* Ölçüler gerçek siteden: 106px yükseklik, yanlarda 80px boşluk, 48px yuvarlak butonlar */
/* Gerçek sitede bordo bant 116px: 106px içerik + altta 10px boşluk */
.baslik { background: var(--bordo); position: sticky; top: 0; z-index: 50; padding-bottom: 10px; }
.ic { display: flex; align-items: center; gap: 0; min-height: 106px; padding: 16px 80px; }
.logo { flex-shrink: 0; display: block; }
.logo :deep(img) { width: 140px !important; height: 74px !important; object-fit: contain; }
/* Arama kutusu sağa yaslı; açılınca sola doğru genişler (SearchBar içinde) */
.arama-yeri { position: relative; flex: 0 1 250px; min-width: 0; height: 44px; margin: 0 21px 0 auto; }
/* Arama kutusuna tıklanınca gerçek sitedeki gibi logonun bittiği yerden butonlara kadar uzanır */
.arama-yeri:focus-within { flex: 1 1 auto; margin-left: 0; }
.sag { display: flex; align-items: center; gap: 9px; }
.hesap { display: flex; align-items: center; gap: 6px; font-family: var(--font-baslik); font-weight: 700; font-size: 20px; color: #fff; padding: 0 10px; }
.sag .giris, .sag .uye { height: 48px; padding: 5px 28px; font-size: 20px; }
.sag .uye.metin { color: #fff; }
.sag .uye { margin-right: -4px; }
.sepet { position: relative; }
.sag .sepet, .sag .hamburger { width: 48px; height: 48px; background: var(--yuzey); }
.sag .hamburger { color: var(--turuncu); }
.rozet { position: absolute; top: -4px; right: -4px; }

/* Geniş ekran (1301px ve üstü): gerçek sitede başlık 138px, logo 182×96, buton yazıları 22px */
@media (min-width: 1301px) {
  .ic { min-height: 128px; }
  .logo :deep(img) { width: 182px !important; height: 96px !important; }
  .sag .giris, .sag .uye { font-size: 22px; padding: 5px 27px; }
}

/* Kırılım noktaları gerçek siteden ölçüldü: tablet (701px ve üstü) büyük başlığı korur */
/* Ana sayfa: başlık slider'ın üstüne biner (her ekran genişliğinde) */
.seffaf { position: absolute; left: 0; right: 0; background: transparent; }
/* Tablet: açılan arama kutusu başlığın %90'ını kaplar */
@media (max-width: 1000px) {
  .ic { position: relative; }
  .arama-yeri:focus-within { position: absolute; top: 29px; left: 5%; right: 5%; height: 48px; margin: 0; z-index: 70; }
}
/* Büyük telefon: arama yuvarlak bir ikona dönüşür, butonlar 36px olur */
@media (max-width: 700px) {
  .ic { padding: 16px 24px; }
  .arama-yeri { flex: 0 0 32px; height: 32px; margin: 0 12px 0 auto; }
  .sag .giris, .sag .uye { height: 36px; padding: 5px 18px; }
  /* Giriş yapmamış kullanıcıda telefonda yer yok: sepet, ürün eklenince açılan mini sepetten görülür */
  .sag .sepet.misafir { display: none; }
}
/* Telefon (ölçüler gerçek siteden, 375px ekranda):
   77px yükseklik, 86×45 logo, 32px yüksekliğinde küçük butonlar */
@media (max-width: 480px) {
  .ic { min-height: 77px; }
  .logo :deep(img) { width: 86px !important; height: 45px !important; }
  .arama-yeri:focus-within { top: 15px; left: 19px; right: 18px; }
  .sag { gap: 4px; }
  .sag .giris, .sag .uye { height: 32px; margin: 0; padding: 5px 6px; font-size: 16px; }
  .hesap span { display: none; }
  .sag .sepet, .sag .hamburger { width: 36px; height: 36px; }
}
</style>
