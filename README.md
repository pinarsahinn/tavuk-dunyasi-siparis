# Tavuk Dünyası Online Sipariş — Ön Yüz Klonu

Tavuk Dünyası'nın online sipariş sitesinin ([onlinesiparis.tavukdunyasi.com](https://onlinesiparis.tavukdunyasi.com)) ön yüzünün, Web Programlama dersi dönem projesi olarak yeniden yazılmış hali. Ürün aramadan sipariş onayına kadar bütün akış çalışır; ödeme ve teslimat simülasyondur.

**Hazırlayan:** Pınar Şahin<br>
**GitHub:** https://github.com/pinarsahinn/tavuk-dunyasi-siparis<br>
**Teknolojiler:** Nuxt 3 · Vue 3 · TypeScript (strict) · Pinia · Express · Firebase · Atomic Design

![Ana sayfa](docs/ekran/ana-sayfa.jpg)

> **Bu bir eğitim projesidir.** Gerçek sipariş alınmaz, ödeme yapılmaz. Tavuk Dünyası ile resmî bir bağı yoktur. Kullanılan görsellerin kaynağı [8. bölümde](#8-görseller-ve-telif) açıklanmıştır.

## İçindekiler

1. [Hızlı başlangıç](#1-hızlı-başlangıç)
2. [Seçilen site ve neden](#2-seçilen-site-ve-neden)
3. [Ekran görüntüleri](#3-ekran-görüntüleri)
4. [Klasör yapısı](#4-klasör-yapısı)
5. [Sayfalar ve render modları](#5-sayfalar-ve-render-modları)
6. [Veri katmanı](#6-veri-katmanı)
7. [Gereksinim tablosu](#7-gereksinim-tablosu)
8. [Görseller ve telif](#8-görseller-ve-telif)
9. [Yapay zekâ kullanımı](#9-yapay-zekâ-kullanımı)
10. [Bilinen eksikler](#10-bilinen-eksikler)
11. [Teslim listesi](#11-teslim-listesi)

---

## 1. Hızlı başlangıç

**Gerekenler:** Node.js 20.19 veya üstü (22 ya da 24 önerilir), npm. Temiz kurulum Node 20, 22 ve 24 ile macOS'ta denendi.

> Kurulumda `EBADENGINE` uyarısı çıkarsa kurulum yine tamamlanır, bu bir hata değildir.

**1. Paketleri kur:**

```bash
npm install
```

**2. Birinci terminalde API'yi başlat** (http://localhost:3001/api):

```bash
npm run api
```

**3. İkinci terminalde siteyi başlat** (http://localhost:3000):

```bash
npm run dev
```

Başka ayar gerekmez. `.env` dosyası yoksa site **demo modunda** açılır.

### Mac, Windows ve Linux

Proje **macOS** üzerinde geliştirildi ve denendi. Paket yöneticisi **npm**'dir, Node.js ile birlikte gelir. Komutlar üç sistemde de aynıdır:

| Adım | Mac / Linux | Windows |
|---|---|---|
| Node.js kur | [nodejs.org](https://nodejs.org) (LTS sürümü) | [nodejs.org](https://nodejs.org) (LTS sürümü) |
| Terminali aç | Terminal veya VS Code terminali | Komut İstemi (cmd) veya VS Code terminali |
| Proje klasörüne gir | `cd tavuk-dunyasi-siparis` | `cd tavuk-dunyasi-siparis` |
| Paketleri kur | `npm install` | `npm install` |
| API (1. terminal) | `npm run api` | `npm run api` |
| Site (2. terminal) | `npm run dev` | `npm run dev` |
| Durdur | `Ctrl + C` | `Ctrl + C` |

- Windows ve Linux için gereken paketlerin indiği kontrol edildi, ama proje bu sistemlerde çalıştırılarak denenmedi.
- Windows PowerShell "betik çalıştırma devre dışı" hatası verirse aynı komutlar Komut İstemi'nde (cmd) yazılır.
- `node_modules` klasörü bir bilgisayardan diğerine kopyalanmaz, her bilgisayarda `npm install` yapılır.

### Denemek için

1. **Üye Ol** sayfasından bir hesap aç. Demo modunda hesap yalnızca o tarayıcıda geçerlidir.
2. Bir ürünü sepete ekle, adres gir ve teslimat adımını geç.
3. Ödemede test kartını kullan:

| Alan | Değer |
|---|---|
| Kart numarası | `4111 1111 1111 1111` |
| Son kullanma | İleri bir tarih, ör. `12/28` |
| CVV | Herhangi 3 rakam |

Kart bilgileri hiçbir yere gönderilmez ve kaydedilmez.

### Firebase'e bağlamak (isteğe bağlı)

1. `.env.example` dosyasını `.env` adıyla kopyala.
2. Firebase konsolunda bir web uygulaması oluştur, `NUXT_PUBLIC_FIREBASE_*` değerlerini doldur.
3. Authentication bölümünde **E-posta/Şifre** girişini aç.
4. Firestore'u oluştur, `firestore.rules` dosyasındaki kuralları yayınla.

`.env` git'e eklenmez.

### Diğer komutlar

| Komut | Ne yapar |
|---|---|
| `npm run build` | SSR sunucu derlemesi (`.output/`) |
| `npm run generate` | Statik çıktı (`.output/public`). Ürünleri API'den çektiği için **API açık olmalı** |
| `npm run typecheck` | TypeScript tip kontrolü |
| `npm test` | Birim testleri (Vitest) |

---

## 2. Seçilen site ve neden

**Site:** Tavuk Dünyası Online Sipariş

- Gerçek bir e-ticaret akışı var: kategori → ürün → seçenek (menüde içecek, makarnada boy) → sepet → adres → teslimat → ödeme → sipariş.
- Daha önce markanın kurumsal sitesinin (tavukdunyasi.com) kopyasını yapmıştım. Bu projede sipariş tarafı, gereksinimlere uygun bir mimariyle sıfırdan kuruldu.
- Belirgin bir tasarım dili var: bordo `#96004B`, turuncu fiyat `#FF3C00`, yuvarlak butonlar, yatay kategori şeridi.

### Gerçek sitede olmayan, eklenen özellikler

Ders gereksinimlerinde istendiği için, sitenin görünümüne uygun şekilde eklendi:

| Özellik | Nerede |
|---|---|
| Favoriler | Kalp düğmesi, Hesabım > Favorilerim |
| Yorum ve puan | Ürün sayfasında "Değerlendirmeler" sekmesi |
| Filtre, sıralama, sayfalama | Kategori sayfasında "Filtrele / Sırala" çekmecesi |
| Marka sayfası | `/marka/[slug]` |
| Hızlı önizleme | Ürün kartında fare üstüne gelince çıkan düğme |
| Menü paneli | Menü düğmesi. Gerçek sitede bu düğme yalnızca dil seçimini açıyor |
| Karanlık tema | Menü panelindeki "Karanlık tema" anahtarı |

---

## 3. Ekran görüntüleri

**Kategori sayfası**

![Kategori sayfası](docs/ekran/kategori.jpg)

**Ürün detay sayfası**

![Ürün detay sayfası](docs/ekran/urun-detay.jpg)

**Telefon görünümü:** ana sayfa, kategori ve ürün detay

![Telefon görünümü](docs/ekran/telefon.jpg)

**Karanlık tema**

![Karanlık tema](docs/ekran/karanlik-tema.jpg)

---

## 4. Klasör yapısı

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
├── tests/                  # Birim testleri (Vitest): form, sepet, API
├── docs/ekran/             # README'deki ekran görüntüleri
├── firestore.rules         # Firestore güvenlik kuralları
├── .env.example
├── AGENTS.md               # Yapay zeka ajanı için proje kuralları
└── AI-LOG.md               # Yapay zeka kullanım kaydı
```

### Atomic Design kuralları

| Katman | Kural |
|---|---|
| Atom | Başka bileşen kullanmaz, store'a ve API'ye dokunmaz |
| Molekül | Atomları birleştirir, yalnızca prop ve emit ile çalışır |
| Organizma | Gerekirse store ve composable kullanır |
| Layout | Sayfanın iskeletidir, veri çekmez |
| Sayfa | Veriyi çeker, parçaları birleştirir |

---

## 5. Sayfalar ve render modları

Render modları `nuxt.config.ts` içindeki `routeRules` ile belirlenir.

- **SSR:** Sayfa her istekte sunucuda hazırlanır. İçeriği değişen ve arama motorunda görünmesi gereken sayfalar için.
- **SSG:** Sayfa derleme sırasında bir kez HTML'e çevrilir. İçeriği sabit sayfalar için.
- **CSR:** Sayfa tarayıcıda oluşur. Kişiye özel sayfalar için.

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

**Dinamik ve iç içe rotalar**
- Dinamik: `/kategori/[slug]`, `/urun/[slug]`, `/marka/[slug]`, `/kampanyalar/[slug]`, `/siparis-onay/[id]`
- İç içe ve dinamik: `/hesabim/siparislerim/[id]`
- `pages/hesabim.vue` üst sayfadır; altındaki 6 sayfa `<NuxtPage />` ile onun içinde açılır.

**Route middleware**
- `auth`: giriş yapmayanı üye girişine yönlendirir
- `guest`: giriş yapmış kullanıcıyı giriş ve kayıt sayfalarından uzak tutar
- `cart-not-empty`: sepet boşken ödemeye geçirmez

**Pencereler ve çekmeceler:** mini sepet, mobil menü, filtre paneli, adres penceresi, giriş penceresi, hızlı önizleme, bildirim (toast)

---

## 6. Veri katmanı

Site iki ayrı veri kaynağı kullanır:

| Kaynak | Hangi veri |
|---|---|
| **Express API** (`server-api/`) | Herkese açık katalog: ürün, kategori, marka, kampanya, banner, şube |
| **Firebase** (Authentication + Firestore) | Kişiye özel veri: profil, sepet, favori, adres, sipariş, yorum |

### Express API

Veriler `server-api/data/*.json` dosyalarından okunur. Hazır araç (json-server) kullanılmadı.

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

Hatalar tek biçimde döner:

```json
{ "success": false, "error": { "code": "NOT_FOUND", "message": "..." } }
```

### Firebase

| Koleksiyon | İçerik | Kim erişir |
|---|---|---|
| `users`, `carts`, `favorites`, `addresses` | Profil, sepet, favori, adres | Yalnızca sahibi |
| `orders` | Siparişler | Yalnızca sahibi; oluşturulduktan sonra değiştirilemez |
| `reviews` | Yorumlar | Herkes okur, yalnızca sahibi yazar ve siler |

Kurallar `firestore.rules` dosyasındadır.

**Demo modu:** Firebase ayarı yoksa aynı veriler tarayıcının localStorage'ında tutulur. Şifreler düz metin değil, SHA-256 özeti olarak saklanır.

---

## 7. Gereksinim tablosu

| Gereksinim | En az | Projede |
|---|---|---|
| Sayfa | 15 | 29 |
| Layout | 4 | 4 (default, auth, checkout, account) |
| Atom / Molekül / Organizma | 15 / 12 / 8 | 18 / 23 / 20 |
| Pinia store | 5 | 7 |
| Composable | 6 | 9 |
| Route middleware | 3 | 3 |
| Dinamik / iç içe rota | 4 | 7 |
| Express ucu | 12 | 16 (3'ü filtre, sıralama ve sayfalama destekler) |
| Firebase koleksiyonu | 4 | 6 |
| SSR / SSG / CSR | 6 / 4 / 2 | 8 / 6 / 15 |
| TypeScript tipi | 12 | 26 (`types/index.ts`) |
| Responsive kırılım | 3 | Telefon (480px altı), tablet (481–1300px), geniş ekran (1301px üstü) |
| Doğrulamalı form | 4 | 8 (giriş, kayıt, şifre sıfırlama, adres, ödeme, profil, iletişim, yorum) |
| Ürün / kategori / marka | 100 / 10 / 8 | 100 / 10 / 8 |

### Bonus

| Bonus | Projede |
|---|---|
| Karanlık tema | Var. Menü panelinden açılır, seçim tarayıcıda saklanır. Renkler `assets/css/main.css` içindeki değişkenlerden gelir |
| Birim testleri (Vitest) | 21 test: form doğrulama (8), sepet (8), Express API (5) |
| Erişilebilirlik | Lighthouse erişilebilirlik puanı 94–98 (25.12.2026, ana sayfa ve ürün sayfası) |

---

## 8. Görseller ve telif

Ders hocası sınıf grubunda "web sitesindeki resimleri veya benzerlerini almalısınız" dediği için sitenin kendi görselleri kullanıldı.

| Gerçek siteden alınan | Bu proje için hazırlanan |
|---|---|
| Ürün fotoğrafları | Bordo logo (açık zeminde kullanılan) |
| 11 slider resmi ve telefon için dikey halleri | Marka logoları |
| Kategori şeridindeki tabak resimleri | Ürün açıklamaları |
| Başlıktaki beyaz "Şeften İste" logosu ve favicon | Fiyatlar ve kaloriler (örnek değerler) |
| Footer resimleri | Bütün kod ve CSS |
| Ürün adları | |

- Alınan görsellerin hakları **Tavuk Dünyası'na aittir** ve yalnızca eğitim amacıyla kullanılmıştır.
- Görseller bir kez indirilip `public/img/` klasörüne kondu. Site çalışırken hedef siteye hiçbir istek atılmaz.
- Sitenin yazı tipi (Baton) lisanslı olduğu için kopyalanmadı. Yerine benzer bir sistem yazı tipi (Avenir Next Condensed / Arial Narrow) kullanıldı.

---

## 9. Yapay zekâ kullanımı

Projede kodlama ajanı olarak **Claude Code** kullanıldı ve kodun büyük kısmını o yazdı.

- [AGENTS.md](AGENTS.md): ajanın uyduğu kurallar
- [AI-LOG.md](AI-LOG.md): neyin istendiği, ne üretildiği, hangi hataların bulunup düzeltildiği ve benim yaptıklarım

---

## 10. Bilinen eksikler

- **Ürün sayısı:** Gerçek sitede 86 ürün var, gereksinim 100 istiyor. Aradaki 14 ürün, bizim eklediğimiz "… Menü" ürünleridir (ör. "Peynirlim Menü") ve o yemeğin fotoğrafını kullanır.
- **Sipariş durumu** "Alındı" olarak kalır. Hazırlanıyor ve yolda adımlarını ilerletecek bir yönetim paneli yok.
- **Şifremi unuttum**, demo modunda e-posta göndermez, yalnızca başarı ekranını gösterir. Firebase bağlıyken gerçek e-posta gider.
- **İletişim formu** doğrulanır ama bir yere gönderilmez.
- **Favoriler sayfası** en fazla 48 ürün listeler (API'nin sayfa sınırı).

---

## 11. Teslim listesi

| İstenen | Nerede |
|---|---|
| Hedef sitenin adı ve seçim gerekçesi | [Bölüm 2](#2-seçilen-site-ve-neden) |
| Kurulum ve çalıştırma adımları | [Bölüm 1](#1-hızlı-başlangıç) |
| Klasör yapısı | [Bölüm 4](#4-klasör-yapısı) |
| Sayfa listesi ve render modu tablosu | [Bölüm 5](#5-sayfalar-ve-render-modları) |
| Bilinen eksikler | [Bölüm 10](#10-bilinen-eksikler) |
| Ajan kuralları ve yapay zekâ günlüğü | [AGENTS.md](AGENTS.md), [AI-LOG.md](AI-LOG.md) |
| Örnek ayar dosyası | [.env.example](.env.example) |
| Örnek JSON verileri | [server-api/data](server-api/data) (ürün, kategori, marka, kampanya, banner, şube) |
| Demo videosu ve kısa rapor | Teslim klasöründe (UBS), repoda değil |

**Temiz kurulum:** Proje boş bir klasörde `npm install` ile kurulup çalıştırıldı. `.env` olmadan da açılır.

**Dürüstlük:** Hazır bir site şablonu kullanılmadı. Kodun büyük kısmı yapay zekâ ajanıyla yazıldı; ayrıntılar [Bölüm 9](#9-yapay-zekâ-kullanımı) ve [AI-LOG.md](AI-LOG.md) içinde.
