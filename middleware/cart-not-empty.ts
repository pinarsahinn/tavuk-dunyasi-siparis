// =========================================================
// MIDDLEWARE: cart-not-empty — sepet boşsa ödeme adımlarına girilmez
// Kullanım: definePageMeta({ middleware: ["auth", "cart-not-empty"] })
// =========================================================
export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return;
  if (useCartStore().bosMu) {
    useUiStore().toastGoster("Sepetin boş. Önce ürün ekle.", "bilgi");
    return navigateTo("/sepet");
  }
});
