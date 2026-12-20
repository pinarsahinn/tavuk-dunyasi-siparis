// =========================================================
// MIDDLEWARE: auth — giriş yapmamış kullanıcıyı giriş sayfasına yollar
// Kullanım (sayfada): definePageMeta({ middleware: "auth" })
// Girişten sonra geri dönebilsin diye gideceği adres ?yonlendir= ile taşınır.
// =========================================================
export default defineNuxtRouteMiddleware(to => {
  if (import.meta.server) return; // bu sayfalar zaten tarayıcıda (CSR) açılıyor
  const auth = useAuthStore();
  if (!auth.girisli) {
    return navigateTo({ path: "/uye-girisi", query: { yonlendir: to.fullPath } });
  }
});
