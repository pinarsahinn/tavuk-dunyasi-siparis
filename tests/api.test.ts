import { beforeAll, describe, expect, it } from "vitest";
import type { PaginatedResponse, Product } from "../types";

const API = `http://localhost:${process.env.API_PORT}/api`;
const urunleriAl = async (adres: string) => (await (await fetch(API + adres)).json()) as PaginatedResponse<Product>;

beforeAll(async () => {
  await import("../server-api/index"); // sunucuyu test portunda başlatır
  for (let i = 0; i < 50; i++) {
    if (await fetch(`${API}/health`).then(r => r.ok, () => false)) return;
    await new Promise(r => setTimeout(r, 50));
  }
  throw new Error("API açılmadı");
});

describe("Express API", () => {
  it("ürünleri sayfalar", async () => {
    const ilk = await urunleriAl("/products?page=1&limit=10");
    const ikinci = await urunleriAl("/products?page=2&limit=10");
    expect(ilk.data).toHaveLength(10);
    expect(ilk.meta).toMatchObject({ page: 1, limit: 10, total: 100, totalPages: 10 });
    expect(ikinci.data[0]!.id).not.toBe(ilk.data[0]!.id);
  });

  it("fiyata göre sıralar", async () => {
    const { data } = await urunleriAl("/products?sort=fiyat-artan&limit=48");
    const fiyatlar = data.map(u => u.price);
    expect(fiyatlar).toEqual([...fiyatlar].sort((a, b) => a - b));
  });

  it("fiyat aralığına göre filtreler", async () => {
    const { data } = await urunleriAl("/products?minPrice=100&maxPrice=300&limit=48");
    expect(data.length).toBeGreaterThan(0);
    expect(data.every(u => u.price >= 100 && u.price <= 300)).toBe(true);
  });

  it("Türkçe harf kullanılmadan da arar", async () => {
    const { data } = await urunleriAl("/search?q=kofte");
    expect(data.some(u => u.name.includes("Köfte"))).toBe(true);
  });

  it("olmayan ürün için 404 ve tek biçimli hata döner", async () => {
    const yanit = await fetch(`${API}/products/boyle-bir-urun-yok`);
    expect(yanit.status).toBe(404);
    expect(await yanit.json()).toMatchObject({ success: false, error: { code: "PRODUCT_NOT_FOUND" } });
  });
});
