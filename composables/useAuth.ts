// =========================================================
// useAuth — giriş/kayıt sayfalarının ortak davranışı
// ---------------------------------------------------------
// Giriş başarılıysa: kullanıcının gitmek istediği sayfaya
// (?yonlendir=/hesabim gibi) ya da ana sayfaya yönlendirir.
// =========================================================
import type { KayitBilgisi } from "~/stores/auth";

export function useAuth() {
  const auth = useAuthStore();
  const route = useRoute();
  const toast = useToast();

  const hedef = () => (typeof route.query.yonlendir === "string" && route.query.yonlendir.startsWith("/") ? route.query.yonlendir : "/");

  async function girisVeYonlendir(email: string, sifre: string): Promise<string | null> {
    const hata = await auth.girisYap(email, sifre);
    if (!hata) {
      toast.basarili(`Hoş geldin${auth.user?.firstName ? ", " + auth.user.firstName : ""}!`);
      await navigateTo(hedef());
    }
    return hata;
  }

  async function kayitVeYonlendir(b: KayitBilgisi): Promise<string | null> {
    const hata = await auth.kayitOl(b);
    if (!hata) {
      toast.basarili("Üyeliğin oluşturuldu.");
      await navigateTo(hedef());
    }
    return hata;
  }

  async function cikis() {
    await auth.cikisYap();
    toast.bilgi("Çıkış yapıldı.");
    await navigateTo("/");
  }

  return {
    user: computed(() => auth.user),
    girisli: computed(() => auth.girisli),
    girisVeYonlendir,
    kayitVeYonlendir,
    cikis
  };
}
