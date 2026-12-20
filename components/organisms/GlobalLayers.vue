<!-- ORGANISM: her sayfada hazır bekleyen pencereler, çekmeceler ve bildirimler.
     app.vue'da bir kere konur; ui store hangisinin açık olduğunu söyler.
     Hepsi tarayıcıya özel olduğu için <ClientOnly> içinde.
     Sayfa değişince açık pencere/çekmece kendiliğinden kapanır;
     açıkken arkadaki sayfanın kayması burada engellenir. -->
<script setup lang="ts">
const route = useRoute();
const ui = useUiStore();
watch(() => route.fullPath, () => {
  if (ui.drawer) ui.drawerKapat();
  if (ui.modal) ui.modalKapat();
});
// Pencere ya da çekmece açıkken arkadaki sayfa kaymasın
watch(() => Boolean(ui.modal || ui.drawer), acik => {
  document.body.style.overflow = acik ? "hidden" : "";
});
</script>

<template>
  <ClientOnly>
    <MiniCart />
    <MobileMenu />
    <LoginModal />
    <AddressModal />
    <QuickViewModal />
    <ToastContainer />
  </ClientOnly>
</template>
