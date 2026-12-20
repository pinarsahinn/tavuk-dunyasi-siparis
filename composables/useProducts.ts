// =========================================================
// useProducts — ürün verisini API'den çeken fonksiyonlar
// ---------------------------------------------------------
// Hepsi Nuxt'ın useFetch'ini kullanır: SSR sayfalarda veri
// sunucuda çekilir, HTML dolu gelir (SEO için iyi).
// Dönen değerler: data, pending (yükleniyor mu), error, refresh
// =========================================================
import type { Product, Category, Brand, Campaign, Banner, Store, ProductQuery, ApiResponse, PaginatedResponse } from "~/types";

export function useProducts() {
  const { url } = useApi();

  /** Ürün listesi: filtre/sıralama/sayfa değişince kendiliğinden yeniden çeker */
  const urunListesi = (sorgu: Ref<ProductQuery> | ComputedRef<ProductQuery>, anahtar = "urunler") =>
    useFetch<PaginatedResponse<Product>>(url("/products"), { query: sorgu, key: anahtar, watch: [sorgu] });

  const urun = (slug: string) =>
    useFetch<ApiResponse<Product>>(url(`/products/${slug}`), { key: `urun-${slug}` });

  const benzerUrunler = (slug: string) =>
    useFetch<ApiResponse<Product[]>>(url(`/products/${slug}/related`), { key: `benzer-${slug}`, lazy: true });

  const kategori = (slug: string) =>
    useFetch<ApiResponse<Category>>(url(`/categories/${slug}`), { key: `kategori-${slug}` });

  const kategoriler = () =>
    useFetch<ApiResponse<Category[]>>(url("/categories"), { key: "kategoriler" });

  const marka = (slug: string) =>
    useFetch<ApiResponse<{ brand: Brand; products: Product[] }>>(url(`/brands/${slug}`), { key: `marka-${slug}` });

  const markalar = () =>
    useFetch<ApiResponse<Brand[]>>(url("/brands"), { key: "markalar" });

  const kampanyalar = () =>
    useFetch<ApiResponse<Campaign[]>>(url("/campaigns"), { key: "kampanyalar" });

  const kampanya = (slug: string) =>
    useFetch<ApiResponse<{ campaign: Campaign; products: Product[] }>>(url(`/campaigns/${slug}`), { key: `kampanya-${slug}` });

  const bannerlar = () =>
    useFetch<ApiResponse<Banner[]>>(url("/banners"), { key: "bannerlar" });

  const subeler = () =>
    useFetch<ApiResponse<Store[]>>(url("/stores"), { key: "subeler" });

  /** Arama kutusu önerileri (useFetch değil: her tuşta elle çağrılır) */
  const aramaOnerileri = (q: string) =>
    $fetch<ApiResponse<{ name: string; slug: string; price: number }[]>>(url("/search/suggestions"), { query: { q } });

  /** Hesabım sayfalarında id listesiyle ürünleri getirir (favoriler) */
  const idIleUrunler = (ids: number[]) =>
    $fetch<PaginatedResponse<Product>>(url("/products"), { query: { ids: ids.join(","), limit: 48 } });

  return {
    urunListesi, urun, benzerUrunler, kategori, kategoriler, marka, markalar,
    kampanyalar, kampanya, bannerlar, subeler, aramaOnerileri, idIleUrunler
  };
}
