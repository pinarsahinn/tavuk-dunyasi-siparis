// =========================================================
// MIDDLEWARE: guest — giriş yapmış kullanıcı giriş/kayıt sayfasını görmez
// Kullanım: definePageMeta({ middleware: "guest" })
// =========================================================
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return;
  if (useAuthStore().girisli) return navigateTo("/hesabim");
});
