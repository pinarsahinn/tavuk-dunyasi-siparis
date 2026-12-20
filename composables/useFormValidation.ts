// =========================================================
// useFormValidation — form doğrulama
// ---------------------------------------------------------
// Her alan için kurallar verilir; dogrula() hepsini kontrol
// eder, hatalar.alanAdi içine Türkçe mesaj yazar.
//
// Kullanım:
//   const form = reactive({ email: "", sifre: "" });
//   const { hatalar, dogrula } = useFormValidation(form, {
//     email: [kurallar.zorunlu(), kurallar.eposta()],
//     sifre: [kurallar.zorunlu(), kurallar.enAz(6)]
//   });
//   if (!dogrula()) return;
// =========================================================

/** Kural: değer uygunsa null, değilse hata mesajı döner */
export type Kural = (deger: unknown, form: Record<string, unknown>) => string | null;

const metin = (d: unknown) => (typeof d === "string" ? d.trim() : d == null ? "" : String(d));

export const kurallar = {
  zorunlu: (mesaj = "Bu alan zorunludur."): Kural => d =>
    (typeof d === "boolean" ? d : metin(d) !== "") ? null : mesaj,
  eposta: (mesaj = "Geçerli bir e-posta adresi girin."): Kural => d =>
    metin(d) === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(metin(d)) ? null : mesaj,
  enAz: (n: number): Kural => d =>
    metin(d) === "" || metin(d).length >= n ? null : `En az ${n} karakter olmalı.`,
  telefon: (mesaj = "Telefon 05XX XXX XX XX biçiminde olmalı."): Kural => d =>
    metin(d) === "" || /^0?5\d{9}$/.test(metin(d).replace(/\D/g, "")) ? null : mesaj,
  ayni: (alan: string, mesaj = "Şifreler aynı değil."): Kural => (d, form) =>
    metin(d) === metin(form[alan]) ? null : mesaj,
  sadeceHarf: (mesaj = "Sadece harf kullanın."): Kural => d =>
    metin(d) === "" || /^[a-zA-ZçğıöşüÇĞİÖŞÜ\s]+$/.test(metin(d)) ? null : mesaj,
  kartNumarasi: (mesaj = "Kart numarası 16 haneli olmalı."): Kural => d =>
    /^\d{16}$/.test(metin(d).replace(/\s/g, "")) ? null : mesaj,
  sonKullanma: (mesaj = "AA/YY biçiminde, geçerli bir tarih girin."): Kural => d => {
    const m = /^(\d{2})\/(\d{2})$/.exec(metin(d));
    if (!m) return mesaj;
    const ay = Number(m[1]);
    const yil = 2000 + Number(m[2]);
    const simdi = new Date();
    const gecerli = ay >= 1 && ay <= 12 && (yil > simdi.getFullYear() || (yil === simdi.getFullYear() && ay >= simdi.getMonth() + 1));
    return gecerli ? null : mesaj;
  },
  cvv: (mesaj = "CVV 3 haneli olmalı."): Kural => d => /^\d{3}$/.test(metin(d)) ? null : mesaj
};

export function useFormValidation<T extends Record<string, unknown>>(
  form: T,
  kuralListesi: Partial<Record<keyof T, Kural[]>>
) {
  // Alan adı → hata mesajı (hata yoksa o alan hiç yok)
  const hatalar = reactive<Record<string, string>>({});

  /** Tek alanı kontrol eder (ör. alandan çıkınca: @blur) */
  function alanDogrula(alan: keyof T): boolean {
    for (const kural of kuralListesi[alan] ?? []) {
      const mesaj = kural(form[alan], form);
      if (mesaj) {
        hatalar[String(alan)] = mesaj;
        return false;
      }
    }
    delete hatalar[String(alan)];
    return true;
  }

  /** Bütün alanları kontrol eder; hepsi doğruysa true */
  function dogrula(): boolean {
    let tamam = true;
    for (const alan of Object.keys(kuralListesi) as (keyof T)[]) {
      if (!alanDogrula(alan)) tamam = false;
    }
    return tamam;
  }

  function temizle() {
    for (const k of Object.keys(hatalar)) delete hatalar[k];
  }

  return { hatalar, dogrula, alanDogrula, temizle };
}
