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
          <AppIconButton etiket="Sepeti aç" class="sepet" @click="ui.drawerAc('mini-sepet')">
            <AppIcon name="sepet" />
            <AppBadge v-if="sepet.adet > 0" class="rozet">{{ sepet.adet }}</AppBadge>
          </AppIconButton>
          <template #fallback>
            <AppIconButton etiket="Sepeti aç" class="sepet"><AppIcon name="sepet" /></AppIconButton>
          </template>
        </ClientOnly>
        <AppIconButton etiket="Menüyü aç" class="hamburger" @click="ui.drawerAc('mobil-menu')"><AppIcon name="menu" :size="26" /></AppIconButton>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* Ölçüler gerçek siteden: 106px yükseklik, yanlarda 80px boşluk, 48px yuvarlak butonlar */
.baslik { background: var(--bordo); position: sticky; top: 0; z-index: 50; }
.ic { display: flex; align-items: center; gap: 16px; min-height: 106px; padding: 16px 80px; }
.logo { flex-shrink: 0; display: block; }
.logo :deep(img) { width: 140px !important; height: 74px !important; object-fit: contain; }
/* Arama kutusu sağa yaslı; açılınca sola doğru genişler (SearchBar içinde) */
.arama-yeri { position: relative; flex: 0 1 250px; min-width: 0; height: 44px; margin-left: auto; transition: flex-basis 0.2s; }
/* Arama kutusuna tıklanınca gerçek sitedeki gibi sola doğru en fazla 652px genişler,
   ama logonun üstüne binmez (boşluk kadar büyür) */
.arama-yeri:focus-within { flex-basis: 652px; }
.sag { display: flex; align-items: center; gap: 8px; }
.hesap { display: flex; align-items: center; gap: 6px; font-family: var(--font-baslik); font-weight: 700; font-size: 20px; color: #fff; padding: 0 10px; }
.sag .giris, .sag .uye { height: 48px; padding: 5px 34px; font-size: 20px; }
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
@media (max-width: 768px) {
  .masaustu { display: none; }
}
@media (max-width: 640px) {
  .ic { flex-wrap: wrap; gap: 10px; padding: 10px 14px; }
  .logo :deep(img) { width: 88px !important; height: 46px !important; }
  .sag { gap: 6px; margin-left: auto; }
  .arama-yeri, .arama-yeri:focus-within { order: 3; flex-basis: 100%; width: 100%; margin-left: 0; }
  .hesap span { display: none; }
  .sag .sepet, .sag .hamburger { width: 44px; height: 44px; }
}
</style>
