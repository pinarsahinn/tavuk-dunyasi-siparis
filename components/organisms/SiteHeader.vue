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
.sag .uye.metin { color: #fff; padding: 5px 16px; }
.sepet { position: relative; }
.sag .sepet, .sag .hamburger { width: 48px; height: 48px; background: #fff; }
.sag .hamburger { color: var(--turuncu); }
.rozet { position: absolute; top: -4px; right: -4px; }

/* Ana sayfa: başlık slider'ın üstüne biner (sadece geniş ekranda) */
@media (min-width: 769px) {
  .seffaf { position: absolute; left: 0; right: 0; background: transparent; }
}
@media (max-width: 1024px) {
  .ic { padding: 12px 24px; min-height: 84px; }
}
/* Telefon ve küçük tablet (ölçüler gerçek siteden, 375px ekranda):
   77px yükseklik, 86×45 logo, 32px yuvarlak arama ikonu, 32px yüksekliğinde küçük butonlar.
   Arama ikonuna dokununca kutu üst bandın tamamını kaplar. */
@media (max-width: 768px) {
  .baslik { position: sticky; }
  .ic { position: relative; min-height: 77px; padding: 16px 24px; }
  .logo :deep(img) { width: 86px !important; height: 45px !important; }
  .arama-yeri { flex: 0 0 32px; height: 32px; margin: 0 12px 0 auto; }
  .arama-yeri:focus-within { position: absolute; top: 15px; left: 19px; right: 18px; height: 48px; margin: 0; z-index: 70; }
  .sag { gap: 4px; }
  .sag .giris, .sag .uye { height: 32px; padding: 5px 6px; font-size: 16px; }
  .sag .uye.metin { padding: 5px 6px; }
  /* Giriş yapmamış kullanıcıda telefonda yer yok: sepet, ürün eklenince açılan mini sepetten görülür */
  .sag .sepet.misafir { display: none; }
  .hesap span { display: none; }
  .sag .sepet, .sag .hamburger { width: 36px; height: 36px; }
}
</style>
