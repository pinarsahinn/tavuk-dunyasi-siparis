<!-- TEMPLATE (layout): giriş/kayıt sayfaları için sade iskelet (sadece logo ve ortada kart). -->
<template>
  <div class="sade">
    <header><NuxtLink to="/" aria-label="Ana sayfaya dön"><AppLogo :yukseklik="48" /></NuxtLink></header>
    <main class="kart"><slot /></main>
    <p class="geri"><NuxtLink to="/">← Alışverişe dön</NuxtLink></p>
  </div>
</template>

<style scoped>
.sade { min-height: 100vh; display: flex; flex-direction: column; align-items: center; padding: 36px 16px; background: var(--zemin); }
header { margin-bottom: 26px; }
.kart { width: 100%; max-width: 460px; background: var(--yuzey); border-radius: 24px; padding: 32px; box-shadow: var(--golge); }
.geri { margin-top: 18px; font-size: 14px; color: var(--vurgu); font-weight: 600; }
@media (max-width: 640px) { .kart { padding: 22px; } }
</style>
