<!-- ORGANISM: her sayfada hazır bekleyen pencereler, çekmeceler ve bildirimler.
     app.vue'da bir kere konur; ui store hangisinin açık olduğunu söyler.
     Hepsi tarayıcıya özel olduğu için <ClientOnly> içinde. -->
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
