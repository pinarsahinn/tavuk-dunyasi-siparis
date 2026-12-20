// =========================================================
// useToast — ekranın köşesinde kısa bildirim gösterir
// Kullanım: const toast = useToast();  toast.basarili("Sepete eklendi")
// Bildirimleri ToastContainer bileşeni çizer (ui store'dan okur).
// =========================================================
export function useToast() {
  const ui = useUiStore();
  return {
    basarili: (mesaj: string) => ui.toastGoster(mesaj, "basarili"),
    hata: (mesaj: string) => ui.toastGoster(mesaj, "hata"),
    bilgi: (mesaj: string) => ui.toastGoster(mesaj, "bilgi")
  };
}
