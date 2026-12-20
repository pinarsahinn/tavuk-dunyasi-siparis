<!-- SAYFA (üst/parent): Hesabım (/hesabim/...)  ·  Render: CSR  ·  İç içe (nested) rota
     Bu dosya çocuk sayfaların ortak kabıdır: <NuxtPage /> yerine
     pages/hesabim/ klasöründeki sayfa (profil, siparişler, adresler...) gelir.
     Buradaki layout ve middleware bütün çocuk sayfalara uygulanır. -->
<script setup lang="ts">
definePageMeta({ layout: "account", middleware: "auth" });
useSeoMeta({ robots: "noindex" });
</script>

<template>
  <div class="hesap-icerik"><NuxtPage /></div>
</template>

<style scoped>
.hesap-icerik { background: var(--kart); border-radius: var(--yaricap); padding: 24px; min-height: 420px; }
.hesap-icerik :deep(h1) { font-size: 30px; margin-bottom: 18px; }
@media (max-width: 640px) { .hesap-icerik { padding: 16px; } }
</style>
