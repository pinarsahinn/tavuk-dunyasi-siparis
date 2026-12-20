<!-- TEMPLATE (layout): hesabım alanı = header + solda hesap menüsü + sağda sayfa + footer. -->
<template>
  <div class="iskelet">
    <SiteHeader />
    <CategoryBar />
    <div class="kapsayici hesap">
      <AccountSidebar />
      <main><slot /></main>
    </div>
    <SiteFooter />
  </div>
</template>

<style scoped>
.iskelet { min-height: 100vh; display: flex; flex-direction: column; }
.hesap { flex: 1; display: grid; grid-template-columns: 270px 1fr; gap: 26px; align-items: start; padding-top: 28px; }
main { min-width: 0; }
@media (max-width: 1024px) { .hesap { grid-template-columns: 1fr; } }
</style>
