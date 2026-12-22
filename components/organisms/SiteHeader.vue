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
    <div class="kapsayici ic">
      <NuxtLink to="/" class="logo" aria-label="Ana sayfa"><AppLogo beyaz :yukseklik="72" /></NuxtLink>

      <div class="arama"><HeaderSearch /></div>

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
.baslik { background: var(--bordo); position: sticky; top: 0; z-index: 50; padding: 10px 0; }
.ic { display: flex; align-items: center; gap: 20px; }
.logo { flex-shrink: 0; }
.arama { flex: 1; max-width: 300px; margin-left: auto; }
.sag { display: flex; align-items: center; gap: 12px; }
.hesap { display: flex; align-items: center; gap: 6px; font-family: var(--font-baslik); font-weight: 700; font-size: 20px; color: #fff; padding: 0 10px; }
.sag .giris, .sag .uye { height: 50px; padding: 0 30px; font-size: 20px; }
.sag .uye.metin { color: #fff; padding: 0 12px; }
.sepet { position: relative; }
.sag .hamburger { color: var(--turuncu); width: 52px; height: 52px; }
.rozet { position: absolute; top: -4px; right: -4px; }

/* Ana sayfa: başlık slider'ın üstüne biner (sadece geniş ekranda) */
@media (min-width: 769px) {
  .seffaf { position: absolute; left: 0; right: 0; background: transparent; padding-top: 24px; }
}
@media (max-width: 768px) {
  .masaustu { display: none; }
}
@media (max-width: 640px) {
  .ic { flex-wrap: wrap; gap: 10px; }
  .logo :deep(img) { height: 46px !important; }
  .sag { gap: 6px; }
  .arama { order: 3; flex-basis: 100%; max-width: none; }
  .sag { margin-left: auto; }
  .hesap span { display: none; }
  .sag .hamburger { width: 44px; height: 44px; }
}
</style>
