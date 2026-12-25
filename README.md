# Tavuk Dünyası Online Sipariş — Ön Yüz Klonu

Web Programlama dersi dönem projesi. Nuxt 3 + Vue 3 (`<script setup lang="ts">`) + TypeScript (strict) + Pinia + Express + Firebase.

**GitHub:** https://github.com/pinarsahinn/tavuk-dunyasi-siparis

> **Eğitim projesidir.** Gerçek sipariş alınmaz, ödeme yapılmaz. **Görseller:** Ders hocası sınıf grubunda "web sitesindeki resimleri veya benzerlerini almalısınız" dediği için ürün fotoğrafları, 11 slider resmi ve bunların telefon için dikey halleri, kategori şeridindeki tabak resimleri başlıktaki beyaz "Şeften İste" logosu, sekmedeki küçük simge (favicon) ve footer resimleri (En Sevilen, telefon, sosyal medya ikonları) gerçek Tavuk Dünyası Online Sipariş sitesinden alınmıştır. Bu resimlerin hakları Tavuk Dünyası'na aittir ve burada yalnızca eğitim amacıyla kullanılmıştır. Ürün adları da gerçek sitedeki adlardır. Açık zeminde kullanılan bordo logo, marka logoları, ürün açıklamaları, fiyatlar ve kaloriler bize aittir. Sayfa düzeni (bordo başlık, ana sayfada slider'ın üstüne binen başlık, kenardan kenara slider, kategori şeridi) gerçek siteye bakılarak yeniden yazılmıştır. Resimler bir kez indirilip `public/img/` klasörüne konmuştur. Site çalışırken hedef siteye hiçbir istek atılmaz; bütün veri kendi Express API'mizden gelir.

---

## 1. Seçilen site ve neden

**Site:** Tavuk Dünyası Online Sipariş (onlinesiparis.tavukdunyasi.com)

**Neden:**
- Gerçek bir e-ticaret akışı var: kategori → ürün → varyant seçimi (menüde içecek, makarnada boy) → sepet → adres → teslimat → ödeme → sipariş takibi.
- Daha önce tavukdunyasi.com kurumsal sitesinin kopyasını yapmıştım. Bu proje, aynı markanın sipariş tarafını gereksinimlere uygun mimariyle sıfırdan kuruyor.
- Tasarım dili (bordo `#96004B`, turuncu fiyat `#FF3C00`, yuvarlak "hap" butonlar, yatay kategori şeridi) incelendi ve kendi CSS'imizle yeniden yazıldı.

**Gerçek sitede olmayan, bizim eklediğimiz özellikler** (gereksinimlerde istendiği için, sitenin görsel diline uygun şekilde):
- Favoriler (kalp ikonu, Hesabım > Favorilerim)
- Ürün yorumları ve puanlama (Firestore `reviews`)
- Sıralama, marka ve fiyat filtresi, sayfalama
- Marka sayfası (`/marka/[slug]`)
- Hızlı önizleme penceresi
- Menü paneli (hamburger buton): gerçek sitede bu buton sadece "Dil Seçimi" kutusu açıyor; gereksinimlerde "mobil menü" istendiği için biz kategori ve sayfa linklerini içeren bir panel yaptık

---

## 2. Kurulum ve çalıştırma

Gerekenler: **Node.js 20+** ve npm.

```bash
npm install
```

İki terminal açın:

```bash
# 1. terminal: Express API (http://localhost:3001/api)
npm run api
```

```bash
# 2. terminal: Nuxt sitesi (http://localhost:3000)
npm run dev
```

### Firebase (isteğe bağlı)

`.env` dosyası **yoksa site demo modunda çalışır**. Üyelik, sepet, favori, adres, sipariş ve yorumlar tarayıcının localStorage'ında tutulur. Demo modunda şifreler düz metin olarak değil, SHA-256 özeti olarak saklanır.

Firebase'e bağlamak için:
1. `.env.example` dosyasını `.env` adıyla kopyalayın.
2. Firebase konsolunda bir web uygulaması oluşturup `NUXT_PUBLIC_FIREBASE_*` değerlerini doldurun.
3. Authentication'da **E-posta/Şifre** girişini açın.
4. Firestore'u oluşturup `firestore.rules` dosyasındaki kuralları yayınlayın.

`.env` git'e eklenmez. Gizli anahtar repoda ya da yapay zeka ajanının bağlamında yoktur.

### Derleme

```bash
npm run build      # SSR sunucu derlemesi (.output/)
npm run generate   # Statik çıktı (.output/public)
npm run typecheck  # vue-tsc ile tip kontrolü
```

> `npm run generate` sırasında **API açık olmalı** (`npm run api`). Generate, SSR sayfaları gezerek HTML üretir ve ürün verisini API'den çeker.

### Denemek için

- Kendi hesabınızı **Üye Ol** sayfasından oluşturun. Demo modunda hesap yalnızca o tarayıcıda geçerlidir.
- Ödeme adımında test kart numarası **4111 1111 1111 1111** kullanılabilir. Son kullanma ileri bir tarih olmalı, CVV herhangi 3 hane olabilir. Kart bilgileri hiçbir yere gönderilmez ve kaydedilmez.

---

## 3. Klasör yapısı

```
tavuk-dunyasi-siparis/
├── app.vue                 # Kök: NuxtLayout + NuxtPage + GlobalLayers, katalog verisi burada çekilir
├── error.vue               # 404 ve genel hata sayfası
├── nuxt.config.ts          # Modüller, runtimeConfig, routeRules (SSR/SSG/CSR)
├── assets/css/main.css     # Renk değişkenleri, ortak sınıflar, kırılma noktaları
├── components/
│   ├── atoms/        (18)  # En küçük parçalar: AppButton, AppInput, AppIcon, AppPrice...
│   ├── molecules/    (23)  # Atomlardan oluşur, sadece prop/emit: ProductCard, SearchBar, FormField...
│   └── organisms/    (20)  # Store kullanabilen büyük bölümler: SiteHeader, MiniCart, ProductGrid...
├── layouts/          (4)   # Templates: default, auth, checkout, account
├── pages/            (29)  # Sayfalar (dosya adı = adres)
├── stores/           (7)   # Pinia: auth, cart, favorites, account, catalog, checkout, ui
├── composables/      (9)   # useProducts, useCart, useAuth, useFormValidation, useListeFiltresi...
├── middleware/       (3)   # auth, guest, cart-not-empty
├── plugins/                # 01.firebase.client.ts, 02.auth.client.ts
├── types/                  # Merkezi TypeScript tipleri (index.ts)
├── utils/                  # firebaseBaglantisi.ts, veriDeposu.ts (Firestore / localStorage)
├── server-api/             # Express API (json-server DEĞİL)
│   ├── index.ts            # 16 endpoint
│   ├── data/*.json         # 100 ürün, 10 kategori, 8 marka, kampanya, banner, şube
│   └── scripts/            # veri-uret.ts, gorsel-uret.ts
├── public/img/             # Ürün, slider, kategori resimleri ve beyaz logo (gerçek siteden) + kendi SVG logolarımız
├── firestore.rules         # Firestore güvenlik kuralları
├── .env.example
├── AGENTS.md               # Yapay zeka ajanı için proje kuralları
└── AI-LOG.md               # Yapay zeka kullanım kaydı
```

**Atomic Design kuralları:**
- Atomlar başka bileşen kullanmaz.
- Moleküller store'a dokunmaz, sadece prop/emit ile çalışır.
- Organizmalar store ve composable kullanabilir.
- Layout'lar veri çekmez.
- Sayfalar veriyi çeker ve parçaları birleştirir.

---

## 4. Sayfalar ve render modları

Render modları `nuxt.config.ts` içindeki `routeRules` ile belirlenir.

| Sayfa | Adres | Render | Neden |
|---|---|---|---|
| Ana sayfa | `/` | **SSR** | Slider ve öne çıkan ürünler sık değişir, SEO önemli |
| Kategori listeleme | `/kategori/[slug]` | **SSR** | Filtre/sıralama adreste; arama motoru görebilmeli |
| Ürün detay | `/urun/[slug]` | **SSR** | Ürün başına SEO (başlık, açıklama, OG görseli) |
| Arama | `/arama?q=` | **SSR** | Sonuçlar sorguya göre sunucuda üretilir |
| Marka | `/marka/[slug]` | **SSR** | Marka ürünleri |
| Kampanyalar | `/kampanyalar`, `/kampanyalar/[slug]` | **SSR** | Kampanyalar değişken |
| Şubeler | `/subeler` | **SSR** | Şube listesi API'den |
| Hakkımızda | `/hakkimizda` | **SSG** | İçerik sabit, build'de HTML'e çevrilir |
| SSS | `/sss` | **SSG** | Sabit |
| İletişim | `/iletisim` | **SSG** | Sabit (form tarayıcıda doğrulanır) |
| Gizlilik Politikası | `/gizlilik-politikasi` | **SSG** | Sabit |
| İade ve Değişim | `/iade-ve-degisim` | **SSG** | Sabit |
| Kullanım Koşulları | `/kullanim-kosullari` | **SSG** | Sabit |
| Sepet | `/sepet` | **CSR** | Kişiye özel, tarayıcıda saklanır |
| Ödeme: adres / teslimat / ödeme | `/odeme/*` | **CSR** | Giriş gerekli, kişiye özel |
| Sipariş onayı | `/siparis-onay/[id]` | **CSR** | Kişiye özel |
| Üye girişi / Üye ol / Şifremi unuttum | `/uye-girisi`, `/kayit-ol`, `/sifremi-unuttum` | **CSR** | Kimlik doğrulama tarayıcıda |
| Hesabım (profil, siparişler, sipariş detayı, adresler, favoriler, yorumlar) | `/hesabim/*` | **CSR** | Giriş gerekli |
| 404 / Hata | herhangi | `error.vue` | |

Toplam: **8 SSR**, **6 SSG**, **CSR** tüm kişisel sayfalar (en az 2 istenmişti).

**Dinamik / iç içe rotalar:**
- `/kategori/[slug]`, `/urun/[slug]`, `/marka/[slug]`, `/kampanyalar/[slug]`, `/siparis-onay/[id]`
- `/hesabim/siparislerim/[id]` (iç içe + dinamik)
- `pages/hesabim.vue` üst sayfa, altındaki 6 sayfa `<NuxtPage />` ile içine yerleşir.

**Açılır pencereler / çekmeceler:**
- Mini sepet çekmecesi, mobil menü, filtre paneli (mobil)
- Adres penceresi, giriş penceresi, hızlı önizleme
- Bildirim (toast)

---

## 5. Gereksinim tablosu

| Gereksinim | En az | Projede |
|---|---|---|
| Sayfa | 15 | 29 sayfa dosyası |
| Layout | 4 | 4 (default, auth, checkout, account) |
| Atom / Molekül / Organizma | 15 / 12 / 8 | 18 / 23 / 20 |
| Pinia store | 5 | 7 |
| Composable | 6 | 9 |
| Middleware | 3 | 3 |
| Dinamik / iç içe rota | 4 | 7 |
| Express endpoint | 12 (2'si filtre/sıralama/sayfalama) | 16 (`/products`, `/categories/:slug/products`, `/search`) |
| Firebase koleksiyonu | 4 | 6: users, carts, favorites, addresses, orders, reviews |
| SSR / SSG / CSR | 6 / 4 / 2 | 8 / 6 / 15+ |
| TypeScript tipi | 12 | 24 (`types/index.ts`) |
| Responsive kırılma noktası | 3 | 1024px, 768px, 640px |
| Doğrulamalı form | 4 | 7: giriş, kayıt, adres, ödeme (+ profil, iletişim, yorum) |
| Ürün / kategori / marka | 100 / 10 / 8 | 100 / 10 / 8 |

### Express API

| Endpoint | Açıklama |
|---|---|
| `GET /api/health` | Sağlık kontrolü |
| `GET /api/products` | **Filtre** (category, brand, q, minPrice, maxPrice, ids), **sıralama** (sort), **sayfalama** (page, limit) |
| `GET /api/products/:slug` | Ürün detayı |
| `GET /api/products/:slug/related` | Benzer ürünler |
| `GET /api/categories` | Kategoriler |
| `GET /api/categories/:slug` | Kategori |
| `GET /api/categories/:slug/products` | Kategorinin ürünleri (filtre/sıralama/sayfalama) |
| `GET /api/brands` | Markalar |
| `GET /api/brands/:slug` | Marka + ürünleri |
| `GET /api/campaigns` | Kampanyalar |
| `GET /api/campaigns/:slug` | Kampanya + ürünleri |
| `GET /api/banners` | Ana sayfa slider |
| `GET /api/search?q=` | Arama (sayfalı) |
| `GET /api/search/suggestions?q=` | Arama kutusu önerileri |
| `GET /api/stores?city=` | Şubeler |
| `GET /api/stores/:slug` | Şube |

Hatalar tek biçimde döner: `{ "success": false, "error": { "code": "NOT_FOUND", "message": "..." } }`.

---

## 6. Bilinen eksikler

- **Firebase henüz bağlı değilse** site demo modunda çalışır; veriler sadece o tarayıcıda kalır. Firebase bilgileri `.env` ile girilince aynı kod Firestore'a yazar.
- Demo modunda "Şifremi unuttum" e-posta göndermez; sadece başarı ekranı gösterir. Gerçek e-posta Firebase bağlıyken gider.
- Sipariş durumu "Alındı" olarak kalır; hazırlanıyor/yolda adımlarını ilerletecek bir yönetim paneli yok.
- Gerçek ödeme yok; kart formu yalnızca doğrulama içindir.
- Gerçek sitede 86 ürün var, gereksinim en az 100 ürün istiyor. Aradaki 14 ürün bizim eklediğimiz "… Menü" ürünleridir (ör. "Peynirlim Menü" = Peynirlim tabağı + içecek) ve o yemeğin fotoğrafını kullanır. Gerçek sitede filtre, sıralama, favori ve hızlı bakış yok; hoca belgede istediği için var ama göze batmasın diye kategori sayfasında "Filtrele / Sırala" butonunun açtığı çekmecede ve ürün kartında fare üstüne gelince çıkan düğmelerde duruyor. Sitenin özel yazı tipi (Baton) lisanslı olduğu için kopyalanmadı; yerine benzer, dar ve kalın bir sistem yazı tipi (Avenir Next Condensed / Arial Narrow) kullanılır.
- `npm run generate` için API'nin çalışıyor olması gerekir.
- Favoriler sayfası en fazla 48 ürünü listeler (API sayfa sınırı).
- İletişim formu bir yere gönderilmez.
