<!-- ORGANISM: sitenin üst kısmı (logo, arama, Giriş Yap / Üye Ol, sepet, menü).
     Kullanıcı ve sepet bilgisi tarayıcıda bilindiği için o kısımlar <ClientOnly> içinde:
     böylece sunucudaki HTML ile tarayıcıdaki aynı olur (hidrasyon hatası olmaz). -->
<script setup lang="ts">
const auth = useAuthStore();
const sepet = useCartStore();
const ui = useUiStore();
</script>

<template>
  <header class="baslik">
    <div class="kapsayici ic">
      <NuxtLink to="/" class="logo" aria-label="Ana sayfa"><AppLogo /></NuxtLink>

      <div class="arama"><HeaderSearch /></div>

      <div class="sag">
        <ClientOnly>
          <template v-if="auth.girisli">
            <NuxtLink to="/hesabim" class="hesap">
              <AppIcon name="kullanici" /> <span>{{ auth.user?.firstName || "Hesabım" }}</span>
            </NuxtLink>
          </template>
          <template v-else>
            <AppButton variant="ikincil" to="/uye-girisi" class="masaustu">Giriş Yap</AppButton>
            <AppButton to="/kayit-ol" class="masaustu">Üye Ol</AppButton>
          </template>
          <AppIconButton etiket="Sepeti aç" class="sepet" @click="ui.drawerAc('mini-sepet')">
            <AppIcon name="sepet" />
            <AppBadge v-if="sepet.adet > 0" class="rozet">{{ sepet.adet }}</AppBadge>
          </AppIconButton>
          <template #fallback>
            <AppIconButton etiket="Sepeti aç" class="sepet"><AppIcon name="sepet" /></AppIconButton>
          </template>
        </ClientOnly>
        <AppIconButton etiket="Menüyü aç" @click="ui.drawerAc('mobil-menu')"><AppIcon name="menu" /></AppIconButton>
      </div>
    </div>
  </header>
</template>

<style scoped>
.baslik { background: var(--zemin); position: sticky; top: 0; z-index: 50; padding: 14px 0; }
.ic { display: flex; align-items: center; gap: 20px; }
.logo { flex-shrink: 0; }
.arama { flex: 1; max-width: 420px; margin-left: auto; }
.sag { display: flex; align-items: center; gap: 10px; }
.hesap { display: flex; align-items: center; gap: 6px; font-weight: 700; color: var(--bordo); padding: 0 10px; }
.sepet { position: relative; }
.rozet { position: absolute; top: -4px; right: -4px; }
@media (max-width: 768px) {
  .masaustu { display: none; }
}
@media (max-width: 640px) {
  .ic { flex-wrap: wrap; gap: 10px; }
  .logo :deep(img) { height: 34px !important; }
  .sag { gap: 6px; }
  .arama { order: 3; flex-basis: 100%; max-width: none; }
  .sag { margin-left: auto; }
  .hesap span { display: none; }
}
</style>
