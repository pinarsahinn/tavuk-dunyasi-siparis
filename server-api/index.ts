// =========================================================
// EXPRESS API (yerel katalog sunucusu)
// ---------------------------------------------------------
// Çalıştırma:  npm run api   →  http://localhost:3001/api
//
// Ürün, kategori, marka, kampanya, banner ve şube bilgilerini
// server-api/data/*.json dosyalarından okuyup JSON olarak verir.
// Nuxt sayfaları bu adreslere istek atar (composables/useApi.ts).
//
// UÇLAR (endpoint) — hepsi GET:
//   1  /api/health                      sunucu çalışıyor mu
//   2  /api/products                    ürün listesi (filtre, sıralama, sayfalama)
//   3  /api/products/:slug              tek ürün
//   4  /api/products/:slug/related      benzer ürünler
//   5  /api/categories                  kategori listesi
//   6  /api/categories/:slug            tek kategori
//   7  /api/categories/:slug/products   kategorinin ürünleri (filtre, sıralama, sayfalama)
//   8  /api/brands                      marka listesi
//   9  /api/brands/:slug                tek marka + ürünleri
//  10  /api/campaigns                   kampanya listesi
//  11  /api/campaigns/:slug             tek kampanya + ürünleri
//  12  /api/banners                     ana sayfa slider görselleri
//  13  /api/search?q=                   arama
//  14  /api/search/suggestions?q=       arama kutusu önerileri
//  15  /api/stores                      şube listesi (?city=)
//  16  /api/stores/:slug                tek şube
// =========================================================
import express from "express";
import type { Request, Response, NextFunction } from "express";
import cors from "cors";
import { readFileSync } from "node:fs";
import type {
  Product, Category, Brand, Campaign, Banner, Store,
  ProductQuery, SortOption, ApiResponse, PaginatedResponse, ApiError, SearchSuggestion
} from "../types";

// ---------- Veriyi dosyalardan oku ----------
function oku<T>(ad: string): T {
  return JSON.parse(readFileSync(new URL(`./data/${ad}.json`, import.meta.url), "utf-8")) as T;
}
const products = oku<Product[]>("products");
const categories = oku<Category[]>("categories");
const brands = oku<Brand[]>("brands");
const campaigns = oku<Campaign[]>("campaigns");
const banners = oku<Banner[]>("banners");
const stores = oku<Store[]>("stores");

// ---------- Yardımcılar ----------
const tamam = <T>(data: T): ApiResponse<T> => ({ success: true, data });

/** Tutarlı hata yanıtı: { success: false, error: { code, message } } */
function hata(res: Response, status: number, code: string, message: string) {
  const govde: ApiError = { success: false, error: { code, message } };
  res.status(status).json(govde);
}

/** Türkçe karakterleri sadeleştirir (arama için): "Köfte" → "kofte" */
function sade(metin: string): string {
  const h: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };
  return metin.toLocaleLowerCase("tr").replace(/[çğıöşü]/g, c => h[c] ?? c);
}

const SIRALAMALAR: SortOption[] = ["onerilen", "fiyat-artan", "fiyat-azalan", "puan", "yeni"];

/** URL'deki ?sort=...&page=... değerlerini güvenli şekilde okur */
function sorguyuOku(req: Request): ProductQuery {
  const q = req.query;
  const sayi = (v: unknown) => (typeof v === "string" && v !== "" && !isNaN(Number(v)) ? Number(v) : undefined);
  const metin = (v: unknown) => (typeof v === "string" && v.trim() !== "" ? v.trim() : undefined);
  const sort = metin(q.sort);
  return {
    category: metin(q.category),
    brand: metin(q.brand),
    q: metin(q.q),
    ids: metin(q.ids)?.split(",").map(Number).filter(n => Number.isInteger(n) && n > 0),
    minPrice: sayi(q.minPrice),
    maxPrice: sayi(q.maxPrice),
    sort: sort && (SIRALAMALAR as string[]).includes(sort) ? (sort as SortOption) : "onerilen",
    page: Math.max(1, sayi(q.page) ?? 1),
    limit: Math.min(48, Math.max(1, sayi(q.limit) ?? 12))
  };
}

/** Filtrele → sırala → sayfala. Ürün listesi veren bütün uçlar bunu kullanır. */
function listele(kaynak: Product[], s: ProductQuery): PaginatedResponse<Product> {
  let liste = kaynak;

  if (s.category) {
    const k = categories.find(c => c.slug === s.category);
    liste = liste.filter(p => p.categoryId === k?.id);
  }
  if (s.brand) {
    const b = brands.find(x => x.slug === s.brand);
    liste = liste.filter(p => p.brandId === b?.id);
  }
  if (s.ids) {
    const istenen = new Set(s.ids);
    liste = liste.filter(p => istenen.has(p.id));
  }
  if (s.q) {
    const aranan = sade(s.q);
    liste = liste.filter(p => sade(p.name).includes(aranan) || sade(p.description).includes(aranan));
  }
  if (s.minPrice !== undefined) liste = liste.filter(p => p.price >= s.minPrice!);
  if (s.maxPrice !== undefined) liste = liste.filter(p => p.price <= s.maxPrice!);

  const sirali = [...liste];
  switch (s.sort) {
    case "fiyat-artan": sirali.sort((a, b) => a.price - b.price); break;
    case "fiyat-azalan": sirali.sort((a, b) => b.price - a.price); break;
    case "puan": sirali.sort((a, b) => b.rating - a.rating); break;
    case "yeni": sirali.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id); break;
    default: sirali.sort((a, b) => Number(b.isPopular) - Number(a.isPopular) || a.id - b.id);
  }

  const page = s.page ?? 1;
  const limit = s.limit ?? 12;
  const total = sirali.length;
  return {
    success: true,
    data: sirali.slice((page - 1) * limit, page * limit),
    meta: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) }
  };
}

// ---------- Uygulama ----------
const app = express();
app.use(cors());

// Her isteği terminale yazar (hata ayıklamak için)
app.use((req: Request, _res: Response, next: NextFunction) => {
  console.log(`${new Date().toLocaleTimeString("tr")}  ${req.method} ${req.originalUrl}`);
  next();
});

const api = express.Router();

// 1
api.get("/health", (_req, res) => {
  res.json(tamam({ status: "ok", products: products.length }));
});

// 2
api.get("/products", (req, res) => {
  res.json(listele(products, sorguyuOku(req)));
});

// 3
api.get("/products/:slug", (req, res) => {
  const urun = products.find(p => p.slug === req.params.slug);
  if (!urun) return hata(res, 404, "PRODUCT_NOT_FOUND", "Ürün bulunamadı");
  res.json(tamam(urun));
});

// 4
api.get("/products/:slug/related", (req, res) => {
  const urun = products.find(p => p.slug === req.params.slug);
  if (!urun) return hata(res, 404, "PRODUCT_NOT_FOUND", "Ürün bulunamadı");
  const benzer = products.filter(p => p.categoryId === urun.categoryId && p.id !== urun.id).slice(0, 4);
  res.json(tamam(benzer));
});

// 5
api.get("/categories", (_req, res) => {
  res.json(tamam([...categories].sort((a, b) => a.order - b.order)));
});

// 6
api.get("/categories/:slug", (req, res) => {
  const k = categories.find(c => c.slug === req.params.slug);
  if (!k) return hata(res, 404, "CATEGORY_NOT_FOUND", "Kategori bulunamadı");
  res.json(tamam(k));
});

// 7
api.get("/categories/:slug/products", (req, res) => {
  const k = categories.find(c => c.slug === req.params.slug);
  if (!k) return hata(res, 404, "CATEGORY_NOT_FOUND", "Kategori bulunamadı");
  res.json(listele(products, { ...sorguyuOku(req), category: k.slug }));
});

// 8
api.get("/brands", (_req, res) => {
  res.json(tamam(brands));
});

// 9
api.get("/brands/:slug", (req, res) => {
  const b = brands.find(x => x.slug === req.params.slug);
  if (!b) return hata(res, 404, "BRAND_NOT_FOUND", "Marka bulunamadı");
  res.json(tamam({ brand: b, products: products.filter(p => p.brandId === b.id) }));
});

// 10
api.get("/campaigns", (_req, res) => {
  res.json(tamam(campaigns));
});

// 11
api.get("/campaigns/:slug", (req, res) => {
  const c = campaigns.find(x => x.slug === req.params.slug);
  if (!c) return hata(res, 404, "CAMPAIGN_NOT_FOUND", "Kampanya bulunamadı");
  res.json(tamam({ campaign: c, products: products.filter(p => c.productIds.includes(p.id)) }));
});

// 12
api.get("/banners", (_req, res) => {
  res.json(tamam(banners));
});

// 13
api.get("/search", (req, res) => {
  const s = sorguyuOku(req);
  if (!s.q) return hata(res, 400, "QUERY_REQUIRED", "Arama için q parametresi gerekli");
  res.json(listele(products, s));
});

// 14
api.get("/search/suggestions", (req, res) => {
  const q = typeof req.query.q === "string" ? sade(req.query.q.trim()) : "";
  if (q.length < 1) return res.json(tamam([]));
  // Gerçek sitedeki gibi: öne çıkan ürünler başta, resim ve açıklamayla
  const oneriler: SearchSuggestion[] = products
    .filter(p => sade(p.name).includes(q))
    .sort((a, b) => Number(b.isPopular) - Number(a.isPopular) || a.id - b.id)
    .slice(0, 8)
    .map(p => ({ name: p.name, slug: p.slug, price: p.price, image: p.images[0] ?? "", description: p.description }));
  res.json(tamam(oneriler));
});

// 15
api.get("/stores", (req, res) => {
  const city = typeof req.query.city === "string" ? req.query.city : "";
  res.json(tamam(city ? stores.filter(s => sade(s.city) === sade(city)) : stores));
});

// 16
api.get("/stores/:slug", (req, res) => {
  const s = stores.find(x => x.slug === req.params.slug);
  if (!s) return hata(res, 404, "STORE_NOT_FOUND", "Şube bulunamadı");
  res.json(tamam(s));
});

app.use("/api", api);

// Hiçbir uca uymayan istek
app.use((_req: Request, res: Response) => hata(res, 404, "NOT_FOUND", "Böyle bir API adresi yok"));

// Beklenmeyen hata
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  hata(res, 500, "SERVER_ERROR", "Sunucuda bir hata oluştu");
});

const PORT = Number(process.env.API_PORT ?? 3001);
app.listen(PORT, () => {
  console.log(`Tavuk Dünyası API hazır: http://localhost:${PORT}/api`);
});
