// =========================================================
// useApi — Express API adresini ve hata mesajını tek yerden verir
// Kullanım: const { url } = useApi();  url("/products")
// =========================================================
import type { ApiError } from "~/types";

export function useApi() {
  const apiBase = useRuntimeConfig().public.apiBase;

  const url = (yol: string) => apiBase + yol;

  /** useFetch / $fetch hatasından okunabilir Türkçe mesaj çıkarır */
  function hataMetni(hata: unknown): string {
    if (hata && typeof hata === "object" && "data" in hata) {
      const govde = (hata as { data?: ApiError }).data;
      if (govde?.error?.message) return govde.error.message;
    }
    return "Sunucuya ulaşılamadı. API çalışıyor mu? (npm run api)";
  }

  return { apiBase, url, hataMetni };
}
