<!-- TEMPLATE (layout): varsayılan iskelet = header + kategori şeridi + sayfa + footer.
     Veri çekmez, sadece yerleşim sağlar. -->
<template>
  <div class="iskelet">
    <SiteHeader />
    <CategoryBar />
    <main id="icerik"><slot /></main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.iskelet { min-height: 100vh; display: flex; flex-direction: column; }
main { flex: 1; }
</style>
