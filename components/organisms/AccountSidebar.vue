<!-- ORGANISM: hesabım sayfalarının sol menüsü. -->
<script setup lang="ts">
const auth = useAuthStore();
const { cikis } = useAuth();
</script>

<template>
  <aside class="yan-menu">
    <div class="kim">
      <span class="avatar">{{ (auth.user?.firstName?.[0] ?? "?").toLocaleUpperCase("tr") }}</span>
      <div><strong>{{ auth.adSoyad || "Hesabım" }}</strong><small>{{ auth.user?.email }}</small></div>
    </div>
    <nav aria-label="Hesap menüsü">
      <AccountNavLink to="/hesabim" ikon="kullanici" tam>Profilim</AccountNavLink>
      <AccountNavLink to="/hesabim/siparislerim" ikon="sepet">Siparişlerim</AccountNavLink>
      <AccountNavLink to="/hesabim/adreslerim" ikon="konum">Adreslerim</AccountNavLink>
      <AccountNavLink to="/hesabim/favorilerim" ikon="kalp">Favorilerim</AccountNavLink>
      <AccountNavLink to="/hesabim/yorumlarim" ikon="yildiz">Yorumlarım</AccountNavLink>
    </nav>
    <AppButton variant="metin" class="cikis" @click="cikis"><AppIcon name="cikis" /> Çıkış yap</AppButton>
  </aside>
</template>

<style scoped>
.yan-menu { background: var(--kart); border-radius: var(--yaricap); padding: 18px; display: grid; gap: 14px; align-content: start; }
.kim { display: flex; gap: 12px; align-items: center; padding-bottom: 14px; border-bottom: 1px solid var(--cizgi); }
.kim small { display: block; color: var(--yazi-soluk); font-size: 12.5px; word-break: break-all; }
.avatar { width: 46px; height: 46px; border-radius: 50%; background: var(--bordo); color: #fff; display: grid; place-items: center; font-weight: 700; font-size: 20px; flex-shrink: 0; }
nav { display: grid; gap: 4px; }
.cikis { justify-self: start; }
/* Tablet ve telefonda menü yatay şerit olur */
@media (max-width: 1024px) {
  .yan-menu { padding: 12px; gap: 10px; }
  .kim { padding-bottom: 10px; }
  nav { display: flex; overflow-x: auto; gap: 6px; scrollbar-width: none; }
  nav :deep(.link) { white-space: nowrap; padding: 9px 12px; }
  .cikis { display: none; }
}
</style>
