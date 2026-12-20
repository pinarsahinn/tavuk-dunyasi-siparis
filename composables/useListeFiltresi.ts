// =========================================================
// useListeFiltresi — listeleme sayfalarının filtre/sıralama/sayfa durumu
// ---------------------------------------------------------
// Seçimler adres çubuğunda tutulur: /kategori/tavuklar?sort=fiyat-artan&page=2
// Böylece sayfa yenilense ya da link paylaşılsa da aynı liste görünür.
// =========================================================
import type { ProductQuery, SortOption } from "~/types";
import type { FiltreDegerleri } from "~/components/organisms/FilterSidebar.vue";

export function useListeFiltresi(sabit: ComputedRef<Partial<ProductQuery>> = computed(() => ({}))) {
  const route = useRoute();
  const router = useRouter();
  const oku = (k: string) => (typeof route.query[k] === "string" ? (route.query[k] as string) : "");

  /** Adres çubuğunu günceller (sayfayı yenilemeden) */
  function yaz(degisen: Record<string, string | number>) {
    const yeni: Record<string, string> = {};
    for (const [k, v] of Object.entries({ ...route.query, ...degisen })) {
      if (v !== "" && v !== undefined && v !== null && !(k === "page" && String(v) === "1") && !(k === "sort" && v === "onerilen")) yeni[k] = String(v);
    }
    router.replace({ query: yeni });
  }

  const sira = computed<SortOption>({
    get: () => (oku("sort") as SortOption) || "onerilen",
    set: v => yaz({ sort: v, page: 1 })
  });
  const sayfa = computed<number>({
    get: () => Math.max(1, Number(oku("page")) || 1),
    set: v => { yaz({ page: v }); if (import.meta.client) window.scrollTo({ top: 0, behavior: "smooth" }); }
  });
  const filtre = computed<FiltreDegerleri>({
    get: () => ({ brand: oku("brand"), minPrice: oku("minPrice"), maxPrice: oku("maxPrice") }),
    set: v => yaz({ ...v, page: 1 })
  });

  /** API'ye gidecek sorgu */
  const sorgu = computed<ProductQuery>(() => ({
    ...sabit.value,
    sort: sira.value,
    page: sayfa.value,
    limit: 12,
    ...(filtre.value.brand ? { brand: filtre.value.brand } : {}),
    ...(filtre.value.minPrice ? { minPrice: Number(filtre.value.minPrice) } : {}),
    ...(filtre.value.maxPrice ? { maxPrice: Number(filtre.value.maxPrice) } : {})
  }));

  return { sira, sayfa, filtre, sorgu };
}
