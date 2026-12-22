<!-- TEMPLATE (layout): varsayılan iskelet = header + sayfa + footer (kategori şeridi ana sayfada ve kategori sayfasında).
     Veri çekmez, sadece yerleşim sağlar. -->
<template>
  <div class="iskelet">
    <SiteHeader />
    <main id="icerik"><slot /></main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.iskelet { min-height: 100vh; display: flex; flex-direction: column; }
main { flex: 1; }
</style>
