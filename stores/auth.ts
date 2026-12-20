// =========================================================
// AUTH STORE — giriş yapan kullanıcı
// ---------------------------------------------------------
// Firebase ayarlıysa Firebase Authentication kullanılır.
// Ayarlı değilse (demo modu) hesaplar tarayıcıda saklanır,
// şifreler SHA-256 ile özetlenip öyle kaydedilir.
// Kullanıcı profili Firestore'da users/{uid} belgesindedir.
// =========================================================
import { defineStore } from "pinia";
import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut,
  onAuthStateChanged, sendPasswordResetEmail, updateProfile
} from "firebase/auth";
import type { User } from "~/types";

export interface KayitBilgisi {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
}

// Firebase hata kodlarını Türkçe mesaja çevirir
const HATALAR: Record<string, string> = {
  "auth/invalid-credential": "E-posta veya şifre hatalı.",
  "auth/wrong-password": "E-posta veya şifre hatalı.",
  "auth/user-not-found": "Bu e-postayla kayıtlı bir hesap yok.",
  "auth/email-already-in-use": "Bu e-posta adresiyle zaten bir hesap var.",
  "auth/weak-password": "Şifre en az 6 karakter olmalı.",
  "auth/invalid-email": "Geçerli bir e-posta adresi girin.",
  "auth/too-many-requests": "Çok fazla deneme yapıldı. Biraz sonra tekrar deneyin.",
  "auth/network-request-failed": "İnternet bağlantısı kurulamadı."
};
function hataMesaji(e: unknown): string {
  const kod = typeof e === "object" && e !== null && "code" in e ? String((e as { code: unknown }).code) : "";
  if (HATALAR[kod]) return HATALAR[kod];
  return e instanceof Error ? e.message : "Bir hata oluştu, tekrar deneyin.";
}

// ---------- Demo modu yardımcıları ----------
interface DemoHesap { uid: string; sifreOzeti: string }
async function ozet(metin: string): Promise<string> {
  const veri = new TextEncoder().encode(metin);
  const tampon = await crypto.subtle.digest("SHA-256", veri);
  return [...new Uint8Array(tampon)].map(b => b.toString(16).padStart(2, "0")).join("");
}
const demoHesaplar = (): Record<string, DemoHesap> =>
  JSON.parse(localStorage.getItem("td:demo-hesaplar") ?? "{}") as Record<string, DemoHesap>;

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: null as User | null,
    /** Oturum bilgisi okundu mu? (middleware bunu bekler) */
    hazir: false
  }),

  getters: {
    girisli: state => state.user !== null,
    adSoyad: state => (state.user ? `${state.user.firstName} ${state.user.lastName}`.trim() : "")
  },

  actions: {
    /** Uygulama açılınca bir kere çağrılır (plugins/auth.client.ts) */
    baslat(): Promise<void> {
      const fb = firebaseBaglantisi();
      if (!fb) {
        const uid = localStorage.getItem("td:demo-oturum");
        const yukle = uid ? this.profilYukle(uid) : Promise.resolve();
        return yukle.finally(() => { this.hazir = true; });
      }
      return new Promise(coz => {
        onAuthStateChanged(fb.auth, async fbKullanici => {
          if (fbKullanici) await this.profilYukle(fbKullanici.uid, fbKullanici.email ?? "");
          else this.user = null;
          this.hazir = true;
          coz();
        });
      });
    },

    async profilYukle(uid: string, email = "") {
      const profil = await belgeOku<User>("users", uid);
      this.user = profil ?? { uid, email, firstName: "", lastName: "", phone: "", createdAt: new Date().toISOString() };
    },

    async girisYap(email: string, sifre: string): Promise<string | null> {
      try {
        const fb = firebaseBaglantisi();
        if (fb) {
          const sonuc = await signInWithEmailAndPassword(fb.auth, email, sifre);
          await this.profilYukle(sonuc.user.uid, email);
        } else {
          const hesap = demoHesaplar()[email.toLowerCase()];
          if (!hesap || hesap.sifreOzeti !== await ozet(sifre)) return HATALAR["auth/invalid-credential"]!;
          localStorage.setItem("td:demo-oturum", hesap.uid);
          await this.profilYukle(hesap.uid, email);
        }
        await this.girisSonrasi();
        return null;
      } catch (e) {
        return hataMesaji(e);
      }
    },

    async kayitOl(b: KayitBilgisi): Promise<string | null> {
      try {
        const fb = firebaseBaglantisi();
        let uid: string;
        if (fb) {
          const sonuc = await createUserWithEmailAndPassword(fb.auth, b.email, b.password);
          await updateProfile(sonuc.user, { displayName: `${b.firstName} ${b.lastName}` });
          uid = sonuc.user.uid;
        } else {
          const hesaplar = demoHesaplar();
          if (hesaplar[b.email.toLowerCase()]) return HATALAR["auth/email-already-in-use"]!;
          uid = "demo-" + Date.now().toString(36);
          hesaplar[b.email.toLowerCase()] = { uid, sifreOzeti: await ozet(b.password) };
          localStorage.setItem("td:demo-hesaplar", JSON.stringify(hesaplar));
          localStorage.setItem("td:demo-oturum", uid);
        }
        const profil: User = {
          uid, email: b.email, firstName: b.firstName, lastName: b.lastName, phone: b.phone,
          createdAt: new Date().toISOString()
        };
        await belgeYaz("users", uid, profil);
        this.user = profil;
        await this.girisSonrasi();
        return null;
      } catch (e) {
        return hataMesaji(e);
      }
    },

    /** Giriş yapınca misafir sepetini hesaba taşır, favorileri yükler */
    async girisSonrasi() {
      await useCartStore().girisYapildi();
      await useFavoritesStore().yukle();
    },

    async cikisYap() {
      const fb = firebaseBaglantisi();
      if (fb) await signOut(fb.auth);
      else localStorage.removeItem("td:demo-oturum");
      this.user = null;
      useCartStore().cikisYapildi();
      useFavoritesStore().$reset();
    },

    async sifreSifirla(email: string): Promise<string | null> {
      try {
        const fb = firebaseBaglantisi();
        if (fb) await sendPasswordResetEmail(fb.auth, email);
        return null;
      } catch (e) {
        return hataMesaji(e);
      }
    },

    async profilGuncelle(veri: Pick<User, "firstName" | "lastName" | "phone">) {
      if (!this.user) return;
      this.user = { ...this.user, ...veri };
      await belgeYaz("users", this.user.uid, this.user);
    }
  }
});
