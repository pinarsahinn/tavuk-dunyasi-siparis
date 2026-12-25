// Nuxt bazı fonksiyonları (reactive, useAuthStore...) import yazmadan verir.
// Testler Nuxt olmadan çalıştığı için onları burada kendimiz tanımlıyoruz.
import { reactive } from "vue";
import { vi } from "vitest";

const depo = new Map<string, string>();

vi.stubGlobal("reactive", reactive);
vi.stubGlobal("localStorage", {
  getItem: (k: string) => depo.get(k) ?? null,
  setItem: (k: string, v: string) => { depo.set(k, v); },
  removeItem: (k: string) => { depo.delete(k); },
  clear: () => depo.clear()
});
// Testlerde kullanıcı giriş yapmamış (misafir) sayılır
vi.stubGlobal("useAuthStore", () => ({ user: null }));
