// definePageMeta({ adim: 1 }) yazabilmek için PageMeta'ya "adim" alanını ekliyoruz
// (ödeme adımları: 0 = Adres, 1 = Teslimat, 2 = Ödeme)
declare module "#app" {
  interface PageMeta {
    adim?: number;
  }
}
export {};
