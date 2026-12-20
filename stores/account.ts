// =========================================================
// ACCOUNT STORE — adresler ve siparişler
// ---------------------------------------------------------
// Hesabım sayfaları ve ödeme adımı buradan okur.
// Firestore: addresses ve orders koleksiyonları (userId alanı ile)
// =========================================================
import { defineStore } from "pinia";
import type { Address, Order } from "~/types";

export const useAccountStore = defineStore("account", {
  state: () => ({
    adresler: [] as Address[],
    siparisler: [] as Order[],
    adresDuzenlenen: null as Address | null
  }),

  getters: {
    varsayilanAdres: state => state.adresler.find(a => a.isDefault) ?? state.adresler[0] ?? null
  },

  actions: {
    async adresleriYukle() {
      const auth = useAuthStore();
      if (!auth.user) return;
      this.adresler = await kayitlariListele<Address>("addresses", "userId", auth.user.uid);
    },

    async adresKaydet(adres: Omit<Address, "id"> & { id?: string }) {
      const auth = useAuthStore();
      if (!auth.user) return;
      // Yeni varsayılan seçildiyse diğerlerinin işaretini kaldır
      if (adres.isDefault) {
        for (const a of this.adresler.filter(x => x.isDefault && x.id !== adres.id)) {
          await kayitGuncelle<Address>("addresses", a.id, { isDefault: false });
        }
      }
      const { id, ...veri } = adres;
      if (id) await kayitGuncelle("addresses", id, { ...veri, userId: auth.user.uid });
      else await kayitEkle("addresses", { ...veri, isDefault: veri.isDefault || this.adresler.length === 0, userId: auth.user.uid });
      await this.adresleriYukle();
    },

    async adresSil(id: string) {
      await kayitSil("addresses", id);
      await this.adresleriYukle();
    },

    async siparisleriYukle() {
      const auth = useAuthStore();
      if (!auth.user) return;
      const liste = await kayitlariListele<Order>("orders", "userId", auth.user.uid);
      this.siparisler = liste.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },

    async siparisVer(siparis: Omit<Order, "id">): Promise<string> {
      const id = await kayitEkle("orders", siparis);
      this.siparisler.unshift({ ...siparis, id });
      return id;
    }
  }
});
