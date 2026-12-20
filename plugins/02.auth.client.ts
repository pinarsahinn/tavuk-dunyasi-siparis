// =========================================================
// OTURUM BAŞLATMA (tarayıcıda, Firebase eklentisinden sonra)
// ---------------------------------------------------------
// Sayfa açılınca: giriş yapılmış mı bak → sepeti ve favorileri yükle.
// Dosya adındaki "02." sırayı belirler: önce 01.firebase çalışır.
// =========================================================
export default defineNuxtPlugin(async () => {
  const auth = useAuthStore();
  await auth.baslat();
  await Promise.all([useCartStore().yukle(), useFavoritesStore().yukle()]);
});
