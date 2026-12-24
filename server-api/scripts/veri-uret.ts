// =========================================================
// ÖRNEK VERİ ÜRETİCİ
// ---------------------------------------------------------
// server-api/data/ klasöründeki .json dosyalarını üretir.
// Bir kere çalıştırıldı:  npx tsx server-api/scripts/veri-uret.ts
// Ürün adları menüden; açıklamalar, fiyatlar, puanlar ve
// şube adresleri bu proje için uydurulmuş örnek verilerdir.
// =========================================================
import { writeFileSync, mkdirSync } from "node:fs";
import type { Category, Brand, Product, ProductBadge, ProductVariant, Campaign, Banner, Store } from "../../types";

const KLASOR = new URL("../data/", import.meta.url);
mkdirSync(KLASOR, { recursive: true });
const yaz = (ad: string, veri: unknown) =>
  writeFileSync(new URL(ad + ".json", KLASOR), JSON.stringify(veri, null, 2) + "\n");

// Türkçe adı adres dostu hale getirir: "Bi'Köri" → "bi-kori"
function slugYap(metin: string): string {
  const harita: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", İ: "i" };
  return metin
    .toLocaleLowerCase("tr")
    .replace(/[çğıöşüİ]/g, h => harita[h] ?? h)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Her çalıştırmada aynı "rastgele" sayıları veren basit üreteç
let tohum = 42;
const rastgele = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;

// ---------------- Kategoriler (10) ----------------
// Sıra gerçek sitedeki kategori şeridiyle aynı
const KATEGORI_LISTESI: [string, string][] = [
  ["Menüler", "Doyurucu menüler ve paylaşım fırsatları"],
  ["Makarnalar", "Şefin elinden İtalyan usulü makarnalar"],
  ["Tavuklar", "Izgarada pişen, birbirinden farklı soslu tavuk tabakları"],
  ["Köfteler", "Özel baharatlarla hazırlanan ızgara köfteler"],
  ["Salatalar", "Hafif ve doyurucu taze salatalar"],
  ["Çocuk Dünyası", "Minikler için özel hazırlanmış menüler"],
  ["Başlangıçlar", "Yemeğe güzel bir başlangıç için atıştırmalıklar"],
  ["Çorbalar", "Günün her saatine sıcacık çorbalar"],
  ["Tatlılar", "Yemeğin üstüne tatlı bir kapanış"],
  ["İçecekler", "Soğuk içecekler, ayran ve su"]
];
// ---------------- Fotoğraflar ----------------
// Hoca "sitedeki resimleri veya benzerlerini kullanın" dedi. Fotoğraflar gerçek
// siteden bir kez alınıp public/img/urunler/ klasörüne kondu.
const foto = (dosya: string) => `/img/urunler/${dosya}`;

const kategoriler: Category[] = KATEGORI_LISTESI.map(([name, description], i) => ({
  id: i + 1,
  slug: slugYap(name),
  name,
  description,
  image: "", // aşağıda, ürün listesinden sonra doldurulur
  icon: `/img/kategori-ikon/${slugYap(name)}.png`, // kategori şeridindeki küçük tabak resmi
  order: i + 1
}));
const kat = (ad: string) => kategoriler.find(k => k.name === ad)!;

// ---------------- Markalar (8) ----------------
const MARKA_LISTESI: [string, string][] = [
  ["Tavuk Dünyası", "Izgara tavuk tabaklarıyla bilinen restoran zinciri"],
  ["Şefin Makarnaları", "Tavuk Dünyası mutfağının makarna serisi"],
  ["Pepsi", "Gazlı içecekler"],
  ["7Up", "Limon aromalı gazlı içecekler"],
  ["Lipton", "Soğuk çay çeşitleri"],
  ["Damla", "Kaynak suyu ve maden suyu"],
  ["Tropicana", "Meyve suları"],
  ["Tatlı Dünyası", "Tavuk Dünyası'nın tatlı serisi"]
];
const markalar: Brand[] = MARKA_LISTESI.map(([name, description], i) => ({
  id: i + 1,
  slug: slugYap(name),
  name,
  description,
  logo: `/img/markalar/${slugYap(name)}.svg`
}));
const marka = (ad: string) => markalar.find(m => m.name === ad)!;

// ---------------- Varyantlar ----------------
// Tavuk ve köfte tabaklarında seçenek yok (gerçek sitedeki gibi; pilav/patates seçeneği kaldırıldı).
const ICECEK_SECIMI: ProductVariant[] = [
  { id: "pepsi", name: "Pepsi", extraPrice: 0 },
  { id: "7up", name: "7up", extraPrice: 0 },
  { id: "ayran", name: "Ayran", extraPrice: 0 },
  { id: "lipton", name: "Lipton Ice Tea", extraPrice: 10 }
];
const BOY: ProductVariant[] = [
  { id: "normal", name: "Normal", extraPrice: 0 },
  { id: "buyuk", name: "Büyük", extraPrice: 35 }
];

// ---------------- Ürünler (100) ----------------
// Adlar ve fotoğraflar gerçek Tavuk Dünyası Online Sipariş sitesindeki ürünlerden.
// Fiyat, kalori ve açıklamalar bize ait (uydurma). Gerçek sitede 86 ürün var;
// 100'e tamamlamak için 14 tane "… Menü" (tabak + içecek) eklendi.
// [ad, fiyat, kalori, kısa açıklama, marka (boşsa Tavuk Dünyası), fotoğraf dosyası]
type Satir = [string, number, number, string, string | null, string];
const URUNLER: Record<string, { varyant: ProductVariant[]; satirlar: Satir[] }> = {
  "Menüler": {
    varyant: ICECEK_SECIMI,
    satirlar: [
      ["Churros Patates'i Abartıyoruz Menüsü", 765, 1450, "Tavuk tabağı, churros patates ve kutu içecek bir arada.", null, "churros-patates-i-abartiyoruz-menusu.png"],
      ["Churros Patates'i Daha Da Abartıyoruz Menüsü", 1156, 2600, "İki tavuk tabağı, bol churros patates ve litrelik içecek.", null, "churros-patates-i-daha-da-abartiyoruz-menusu.png"],
      ["Akılalmaz Lezzet Üçlüsü Menü", 1590, 3500, "Üç farklı tavuk tabağı ve içecekleri; kalabalık sofralar için.", null, "akilalmaz-lezzet-uclusu-menu.png"],
      ["Dört Dörtlük Menü", 2100, 4800, "Dört kişilik tavuk keyfi ve litrelik içecek.", null, "dort-dortluk-menu.png"],
      ["Lezzet İkilisi Menü", 1080, 2300, "İki tabak tavuk ve iki içecek; paylaşmanın lezzetli hali.", null, "lezzet-ikilisi-menu.png"],
      ["Lezzette Tek Menü", 560, 1200, "Tek kişilik tavuk tabağı ve kutu içecek.", null, "lezzette-tek-menu.png"],
      ["Maç Menüsü", 1250, 2900, "Maç keyfine eşlik eden tavuk tabakları ve atıştırmalıklar.", null, "mac-menusu.png"],
      ["Mucidinden Menü", 590, 1250, "Mucidinden soslu tavuk, yanında içecek.", null, "mucidinden-menu.png"],
      ["Schnitzel Menü", 610, 1350, "Çıtır schnitzel tabağı ve kutu içecek.", null, "schnitzel-menu.png"],
      ["Şefin Menüsü", 640, 1300, "Şefin seçtiği tavuk tabağı ve içecek.", null, "sefin-menusu.png"],
      ["Çocuk Dünyası Menüleri Lipton Ice Tea ile", 340, 720, "Minik tavuk tabağı, oyuncak ve Lipton Ice Tea.", null, "cocuk-dunyasi-menuleri-lipton-ice-tea-ile.png"],
      ["Çocuk Dünyası Menüleri Tropicana ile", 340, 700, "Minik tavuk tabağı, oyuncak ve Tropicana meyve suyu.", null, "cocuk-dunyasi-menuleri-tropicana-ile.png"],
      ["The Tavuk Menü", 585, 1050, "The Tavuk tabağı ve kutu içecek.", null, "the-tavuk.png"],
      ["Peynirlim Menü", 585, 1140, "Peynirlim tabağı ve kutu içecek.", null, "peynirlim.png"],
      ["Tavuk Teriyaki Menü", 585, 1090, "Tavuk Teriyaki tabağı ve kutu içecek.", null, "tavuk-teriyaki.png"],
      ["Kekiklim Menü", 585, 1030, "Kekiklim tabağı ve kutu içecek.", null, "kekiklim.png"],
      ["Kremantar Menü", 585, 1180, "Kremantar tabağı ve kutu içecek.", null, "kremantar.png"],
      ["Bi'Köri Menü", 585, 1110, "Bi'Köri tabağı ve kutu içecek.", null, "bi-kori.png"],
      ["Közlüce Menü", 585, 1060, "Közlüce tabağı ve kutu içecek.", null, "kozluce.png"],
      ["Barbeküs Menü", 585, 1120, "Barbeküs tabağı ve kutu içecek.", null, "barbekus.png"],
      ["Labiate Menü", 585, 1070, "Labiate tabağı ve kutu içecek.", null, "labiate.png"],
      ["Café de Paris Menü", 585, 1130, "Café de Paris soslu tavuk ve kutu içecek.", null, "cafe-de-paris-soslu-tavuk.png"],
      ["Mangal Köfte Menü", 615, 1250, "Mangal Köfte tabağı ve kutu içecek.", null, "mangal-kofte.png"],
      ["Kendini Beğenmiş Köfte Menü", 625, 1290, "Kendini Beğenmiş Köfte tabağı ve kutu içecek.", null, "kendini-begenmis-kofte.png"],
      ["Linguine Alfredo Menü", 560, 1180, "Linguine Alfredo ve kutu içecek.", "Şefin Makarnaları", "linguine-alfredo.png"],
      ["Penne Napoliten Menü", 540, 1080, "Penne Napoliten ve kutu içecek.", "Şefin Makarnaları", "penne-napoliten.png"]
    ]
  },
  "Tavuklar": {
    varyant: [],
    satirlar: [
      ["The Tavuk", 525, 820, "Sadeliği sevenler için baharatlı ızgara tavuk.", null, "the-tavuk.png"],
      ["Tavuk Teriyaki", 525, 860, "Tatlı ve tuzlu teriyaki sosuyla Uzak Doğu esintisi.", null, "tavuk-teriyaki.png"],
      ["Peynirlim", 525, 910, "Üzerinde eriyen peynirlerle ızgara tavuk.", null, "peynirlim.png"],
      ["Alinazik Tavuk", 545, 930, "Közlenmiş patlıcanlı yoğurt yatağında tavuk.", null, "alinazik-tavuk.png"],
      ["Bademli Çıtır Schnitzel", 535, 980, "Bademli kaplamasıyla çıtır çıtır tavuk göğsü.", null, "bademli-citir-schnitzel.png"],
      ["Baharatlım", 515, 840, "Bol baharatla marine edilmiş ızgara tavuk.", null, "baharatlim.png"],
      ["Barbeküs", 525, 890, "Barbekü soslu, isli lezzette tavuk.", null, "barbekus.png"],
      ["Bi'Köri", 525, 880, "Köri soslu, yumuşacık tavuk parçaları.", null, "bi-kori.png"],
      ["Bi'Margarita", 535, 900, "Domates, mozzarella ve fesleğenle tavuk.", null, "bi-margarita.png"],
      ["Café de Paris Soslu Tavuk", 525, 900, "Tereyağlı ve otlu Fransız sosuyla tavuk.", null, "cafe-de-paris-soslu-tavuk.png"],
      ["Chili Lokumu (Hafif Acı)", 525, 870, "Hafif acı chili soslu lokum gibi tavuk.", null, "chili-lokumu-hafif-aci.png"],
      ["Efsane Buffalo (Orta Acı)", 525, 880, "Orta acı buffalo soslu tavuk.", null, "efsane-buffalo-orta-aci.png"],
      ["Fülfül (Süper Acı)", 525, 860, "Acıyı sevenlere süper acı soslu tavuk.", null, "fulful-super-aci.png"],
      ["Kekiklim", 495, 790, "Kekik ve zeytinyağıyla marine edilmiş tavuk.", null, "kekiklim.png"],
      ["Kendini Beğenmiş Tavuk (Çok Acı)", 535, 880, "Çok acı, kendinden emin bir tavuk tabağı.", null, "kendini-begenmis-tavuk-cok-aci.png"],
      ["Közlüce", 525, 850, "Közlenmiş biber ve domatesle tavuk.", null, "kozluce.png"],
      ["Kremantar", 525, 950, "Kremalı mantar soslu tavuk.", null, "kremantar.png"],
      ["Labiate", 525, 830, "Nane ve kekik gibi otlarla tavuk.", null, "labiate.png"],
      ["Mucidinden Soslu Tavuk", 525, 890, "Markanın imza sosuyla tavuk.", null, "mucidinden-soslu-tavuk.png"],
      ["Sriracha Soslu Tavuk (Çok Acı)", 525, 870, "Sriracha sosuyla çok acı tavuk.", null, "sriracha-soslu-tavuk-cok-aci.png"],
      ["Şefin Tavası", 565, 960, "Şefin özel tavasında sebzeli tavuk.", null, "sefin-tavasi.png"]
    ]
  },
  "Köfteler": {
    varyant: [],
    satirlar: [
      ["Kendini Beğenmiş Köfte", 565, 1010, "Acılı sosla servis edilen ızgara köfte.", null, "kendini-begenmis-kofte.png"],
      ["Mangal Köfte", 555, 990, "Mangalda pişmiş gibi lezzetli ızgara köfte.", null, "mangal-kofte.png"]
    ]
  },
  "Makarnalar": {
    varyant: BOY,
    satirlar: [
      ["Linguine Alfredo", 495, 880, "Kremalı alfredo soslu linguine.", "Şefin Makarnaları", "linguine-alfredo.png"],
      ["Linguine Napoliten", 475, 760, "Domates soslu linguine.", "Şefin Makarnaları", "linguine-napoliten.png"],
      ["Linguine Schnitzel", 525, 980, "Domates soslu linguine ve çıtır schnitzel.", "Şefin Makarnaları", "linguine-schnitzel.png"],
      ["Penne Alfredo", 495, 870, "Kremalı alfredo soslu penne.", "Şefin Makarnaları", "penne-alfredo.png"],
      ["Penne Napoliten", 475, 750, "Domates soslu penne.", "Şefin Makarnaları", "penne-napoliten.png"],
      ["Penne Schnitzel", 525, 970, "Domates soslu penne ve çıtır schnitzel.", "Şefin Makarnaları", "penne-schnitzel.png"]
    ]
  },
  "Salatalar": {
    varyant: [],
    satirlar: [
      ["Çıtır Tavuklum", 445, 620, "Yeşillikler üzerinde çıtır tavuk parçaları.", null, "citir-tavuklum.png"],
      ["Humuslu Falafel Salata", 435, 590, "Humus ve falafelle doyurucu salata.", null, "humuslu-falafel-salata.png"],
      ["Schnitzel Salata", 455, 650, "Yeşillikler ve dilimlenmiş schnitzel.", null, "schnitzel-salata.png"],
      ["Sezarım Tavuklum", 445, 610, "Sezar soslu, ızgara tavuklu salata.", null, "sezarim-tavuklum.png"],
      ["Şefin Salatası", 425, 480, "Şefin seçtiği mevsim yeşillikleri.", null, "sefin-salatasi.png"]
    ]
  },
  "Çorbalar": {
    varyant: [],
    satirlar: [
      ["Domates Çorbası", 135, 190, "Kremalı domates çorbası.", null, "domates-corbasi.png"],
      ["Mercimek Çorbası", 135, 210, "Limon ve kırmızı biberle mercimek çorbası.", null, "mercimek-corbasi.png"],
      ["Tavuk Suyu Çorbası", 145, 180, "Şehriyeli, tavuk etli çorba.", null, "tavuk-suyu-corbasi.png"]
    ]
  },
  "Başlangıçlar": {
    varyant: BOY,
    satirlar: [
      ["Churros Patates", 165, 420, "Yıldız şeklinde, çıtır churros patates.", null, "churros-patates.png"],
      ["Falafel", 175, 360, "Nohuttan çıtır falafel topları.", null, "falafel.png"],
      ["Humus", 145, 280, "Tahinli, zeytinyağlı humus.", null, "humus.png"],
      ["Peynir Çubukları", 185, 430, "Eriyen peynirli çıtır çubuklar.", null, "peynir-cubuklari.png"],
      ["Peynirli Patates Topları", 175, 410, "İçi cheddarlı patates topları.", null, "peynirli-patates-toplari.png"],
      ["Çıtır Tavuk Küpleri", 195, 450, "Lokmalık çıtır tavuk küpleri.", null, "citir-tavuk-kupleri.png"],
      ["Karışık Başlangıç Tabağı", 345, 880, "Birkaç başlangıcın bir arada olduğu paylaşım tabağı.", null, "karisik-baslangic-tabagi.png"],
      ["Alinazik", 155, 260, "Közlenmiş patlıcan ve sarımsaklı yoğurt.", null, "alinazik.png"],
      ["Beğendi", 155, 290, "Kremalı patlıcan beğendi.", null, "begendi.png"],
      ["Beş Baharatlı Patates (Büyük)", 155, 480, "Beş çeşit baharatla patates, büyük boy.", null, "bes-baharatli-patates-buyuk.png"],
      ["Beş Baharatlı Patates (Orta)", 120, 340, "Beş çeşit baharatla patates, orta boy.", null, "bes-baharatli-patates-orta.png"],
      ["Klasik Patates (Büyük)", 145, 460, "Klasik patates kızartması, büyük boy.", null, "klasik-patates-buyuk.png"],
      ["Klasik Patates (Orta)", 110, 320, "Klasik patates kızartması, orta boy.", null, "klasik-patates-orta.png"]
    ]
  },
  "Tatlılar": {
    varyant: [],
    satirlar: [
      ["Pastel de Nata", 145, 290, "Portekiz usulü kremalı tart.", "Tatlı Dünyası", "pastel-de-nata.png"],
      ["Fındıklı Fırın Sütlaç", 135, 310, "Üzeri fındıklı fırın sütlaç.", "Tatlı Dünyası", "findikli-firin-sutlac.png"],
      ["Tiramisu", 165, 380, "Kahveli, mascarponeli İtalyan tatlısı.", "Tatlı Dünyası", "tiramisu.png"]
    ]
  },
  "İçecekler": {
    varyant: [],
    satirlar: [
      ["Portakal Suyu", 95, 110, "Taze sıkılmış portakal suyu.", null, "portakal-suyu.png"],
      ["Limonata", 85, 120, "Ev yapımı limonata.", null, "limonata.png"],
      ["Karadut Suyu", 95, 120, "Serinletici karadut suyu.", null, "karadut-suyu.png"],
      ["Çilekli Limonata", 95, 130, "Çilekli ev yapımı limonata.", null, "cilekli-limonata.png"],
      ["Karadutlu Limonata", 95, 130, "Karadutlu ev yapımı limonata.", null, "karadutlu-limonata.png"],
      ["7up (1 L)", 85, 420, "Litrelik limon aromalı gazlı içecek.", "7Up", "7up-1-l.png"],
      ["7up (33 cl)", 55, 140, "Kutu limon aromalı gazlı içecek.", "7Up", "7up-33-cl.png"],
      ["Ayran", 40, 70, "Soğuk ve köpüklü ayran.", null, "ayran.jpg"],
      ["Damla Soda (20 cl)", 30, 0, "Sade maden suyu.", "Damla", "damla-soda-20-cl.png"],
      ["Damla Su (50 cl)", 20, 0, "Kaynak suyu.", "Damla", "damla-su-50-cl.png"],
      ["Lipton Ice Tea Limon (33 cl)", 55, 100, "Limonlu soğuk çay.", "Lipton", "lipton-ice-tea-limon-33-cl.png"],
      ["Lipton Ice Tea Mango (33 cl)", 55, 105, "Mangolu soğuk çay.", "Lipton", "lipton-ice-tea-mango-33-cl.png"],
      ["Lipton Ice Tea Şeftali (33 cl)", 55, 105, "Şeftalili soğuk çay.", "Lipton", "lipton-ice-tea-seftali-33-cl.png"],
      ["Pepsi (1 L)", 85, 430, "Litrelik kola.", "Pepsi", "pepsi-1-l.png"],
      ["Pepsi (33 cl)", 55, 140, "Kutu kola.", "Pepsi", "pepsi-33-cl.png"],
      ["Pepsi Zero Sugar (1 L)", 85, 5, "Şekersiz litrelik kola.", "Pepsi", "pepsi-zero-sugar-1-l.png"],
      ["Pepsi Zero Sugar (33 cl)", 55, 2, "Şekersiz kutu kola.", "Pepsi", "pepsi-zero-sugar-33-cl.png"],
      ["Tropicana Karışık (33 cl)", 60, 150, "Karışık meyve suyu.", "Tropicana", "tropicana-karisik-33-cl.png"]
    ]
  },
  "Çocuk Dünyası": {
    varyant: [],
    satirlar: [
      ["Çıtır Çıtır Tavuklum", 305, 640, "8 parça çıtır tavuk, patates ve içecek.", null, "citir-citir-tavuklum.png"],
      ["Neşeli Tavuklum", 295, 600, "Mini ızgara tavuk, pilav ve içecek.", null, "neseli-tavuklum.png"],
      ["Sevimli Köftem", 315, 650, "Mini köfteler, patates ve içecek.", null, "sevimli-koftem.png"]
    ]
  }
};

// Kategori resmi = o kategorideki ilk ürünün fotoğrafı
for (const k of kategoriler) k.image = foto(URUNLER[k.name]!.satirlar[0]![5]);

// Gerçek sitenin ana sayfasında öne çıkan ürünler (ana sayfada "önerilen" sırasında başa gelir)
const ONE_CIKANLAR = new Set(["The Tavuk", "Linguine Alfredo", "Linguine Napoliten", "Linguine Schnitzel", "Tavuk Teriyaki",
  "Peynirlim", "Churros Patates'i Abartıyoruz Menüsü", "Churros Patates'i Daha Da Abartıyoruz Menüsü", "Bademli Çıtır Schnitzel",
  "Bi'Köri", "Café de Paris Soslu Tavuk", "Dört Dörtlük Menü", "Fülfül (Süper Acı)", "Kekiklim", "Közlüce", "Kremantar",
  "Labiate", "Lezzet İkilisi Menü"]);

// Gerçek sitede kartın sağ üstünde turuncu etiket olan ürünler (22.12.2026'da bakıldı)
const ETIKETLER: Record<string, ProductBadge> = {
  "The Tavuk": "yeni", "Churros Patates": "yeni", "Pastel de Nata": "yeni", "Tiramisu": "yeni",
  "Peynirli Patates Topları": "populer", "Çıtır Tavuk Küpleri": "populer", "Tavuk Suyu Çorbası": "populer",
  "Portakal Suyu": "populer", "Çıtır Tavuklum": "populer"
};

const urunler: Product[] = [];
for (const [kategoriAdi, { varyant, satirlar }] of Object.entries(URUNLER)) {
  const k = kat(kategoriAdi);
  satirlar.forEach(([name, price, calories, description, markaAdi, dosya]) => {
    const puan = Math.round((3.6 + rastgele() * 1.4) * 10) / 10;
    urunler.push({
      id: urunler.length + 1,
      slug: slugYap(name),
      name,
      description,
      price,
      oldPrice: null, // gerçek sitede üstü çizili fiyat yok; indirimler kampanya sayfasında
      categoryId: k.id,
      brandId: marka(markaAdi ?? "Tavuk Dünyası").id,
      images: [foto(dosya)],
      variants: varyant,
      rating: puan,
      reviewCount: Math.floor(5 + rastgele() * 240),
      calories,
      isNew: ETIKETLER[name] === "yeni",
      badge: ETIKETLER[name] ?? null,
      isPopular: ONE_CIKANLAR.has(name), // gerçek sitenin ana sayfasındaki ürünler
      tags: [k.name.toLocaleLowerCase("tr")]
    });
  });
}

// ---------------- Kampanyalar ----------------
const KAMPANYA_GORSELI = ["/img/bannerlar/banner-1.jpg", "/img/bannerlar/banner-2.jpg", "/img/bannerlar/banner-5.jpg", foto("mercimek-corbasi.png")];
const urunId = (ad: string) => urunler.find(u => u.name === ad)!.id;
const kampanyalar: Campaign[] = [
  { title: "Yılbaşı Menüleri", description: "Yılbaşına özel menülerde %20 indirim.", discountPercent: 20,
    productIds: ["Dört Dörtlük Menü", "Lezzet İkilisi Menü", "Akılalmaz Lezzet Üçlüsü Menü"].map(urunId), validUntil: "2026-12-31" },
  { title: "Makarna Günleri", description: "Bütün Şefin Makarnaları'nda %15 indirim.", discountPercent: 15,
    productIds: urunler.filter(u => u.brandId === marka("Şefin Makarnaları").id).map(u => u.id), validUntil: "2027-01-15" },
  { title: "Tatlıya Tatlı", description: "Tatlılarda ikincisine %50 indirim.", discountPercent: 50,
    productIds: urunler.filter(u => u.categoryId === kat("Tatlılar").id).map(u => u.id), validUntil: "2027-01-31" },
  { title: "Çorba Mevsimi", description: "Kış boyunca çorbalarda %10 indirim.", discountPercent: 10,
    productIds: urunler.filter(u => u.categoryId === kat("Çorbalar").id).map(u => u.id), validUntil: "2027-02-28" }
].map((c, i) => ({ id: i + 1, slug: slugYap(c.title), image: KAMPANYA_GORSELI[i]!, ...c }));

// ---------------- Bannerlar (ana sayfa slider) ----------------
// Gerçek sitedeki 11 slider resmi (dosya adı: banner-N). Sıra gerçek sitedeki gibi.
// mobil-1 … mobil-11: aynı afişlerin telefonda görünen dikey halleri.
const bannerlar: Banner[] = ([
  [1, "jpg", "Yeni Yıl!", "Yılbaşı menülerinde %20 indirim", "/kampanyalar", "#96004B"],
  [2, "jpg", "Şefin Tavuklu Makarnaları", "Yeni linguine ve penne çeşitleri", "/kategori/makarnalar", "#FF3C00"],
  [7, "jpg", "Protein Dünyası", "Bol proteinli, çok lezzetli", "/kategori/tavuklar", "#96004B"],
  [8, "jpg", "Bademli Çıtır Schnitzel", "Proteini yüksek, çıtırlığı bol", "/urun/bademli-citir-schnitzel", "#96004B"],
  [3, "png", "Churros Patates", "Abartıyoruz menüsüyle tanış", "/kategori/menuler", "#5B2A86"],
  [4, "jpg", "Köfte Severlere", "Mangal ve Kendini Beğenmiş Köfte", "/kategori/kofteler", "#B3541E"],
  [9, "png", "Çocuk Dünyası", "Minikler için neşeli menüler", "/kategori/cocuk-dunyasi", "#5B2A86"],
  [10, "jpg", "Salatalar", "Hafif ve doyurucu salatalar", "/kategori/salatalar", "#3E8E41"],
  [11, "jpg", "Başlangıçlar", "Yemeğe güzel bir başlangıç", "/kategori/baslangiclar", "#F2A900"],
  [5, "jpg", "Tatlı Bir Son", "İkinci tatlıya %50 indirim", "/kategori/tatlilar", "#7A1F3D"],
  [6, "jpg", "İçecekler", "Serinleten içecekler", "/kategori/icecekler", "#1E5AA8"]
] as const).map(([no, uzanti, title, subtitle, link, color], i) => ({
  id: i + 1, image: `/img/bannerlar/banner-${no}.${uzanti}`, mobileImage: `/img/bannerlar/mobil-${i + 1}.webp`, title, subtitle, link, color
}));

// ---------------- Şubeler (mağazalar) ----------------
const subeler: Store[] = [
  ["Kadıköy Çarşı", "İstanbul", "Kadıköy"],
  ["Beşiktaş Meydan", "İstanbul", "Beşiktaş"],
  ["Ataşehir Cadde", "İstanbul", "Ataşehir"],
  ["Kızılay", "Ankara", "Çankaya"],
  ["Bornova Cadde", "İzmir", "Bornova"],
  ["Nilüfer", "Bursa", "Nilüfer"],
  ["Lara", "Antalya", "Muratpaşa"],
  ["Seyhan", "Adana", "Seyhan"]
].map(([name, city, district], i) => ({
  id: i + 1,
  slug: slugYap(name),
  name,
  city,
  district,
  address: `Örnek Mahallesi, ${i + 1}. Sokak No:${10 + i * 3}, ${district} / ${city}`,
  phone: `0850 000 00 ${String(10 + i).padStart(2, "0")}`,
  hours: "10:00 - 22:00"
}));

yaz("categories", kategoriler);
yaz("brands", markalar);
yaz("products", urunler);
yaz("campaigns", kampanyalar);
yaz("banners", bannerlar);
yaz("stores", subeler);

console.log(`Yazıldı: ${kategoriler.length} kategori, ${markalar.length} marka, ${urunler.length} ürün, ` +
  `${kampanyalar.length} kampanya, ${bannerlar.length} banner, ${subeler.length} şube`);
