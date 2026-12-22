// =========================================================
// ÖRNEK VERİ ÜRETİCİ
// ---------------------------------------------------------
// server-api/data/ klasöründeki .json dosyalarını üretir.
// Bir kere çalıştırıldı:  npx tsx server-api/scripts/veri-uret.ts
// Ürün adları menüden; açıklamalar, fiyatlar, puanlar ve
// şube adresleri bu proje için uydurulmuş örnek verilerdir.
// =========================================================
import { writeFileSync, mkdirSync } from "node:fs";
import type { Category, Brand, Product, ProductVariant, Campaign, Banner, Store } from "../../types";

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
const KATEGORI_LISTESI: [string, string][] = [
  ["Menüler", "Doyurucu menüler ve paylaşım fırsatları"],
  ["Tavuklar", "Izgarada pişen, birbirinden farklı soslu tavuk tabakları"],
  ["Köfteler", "Özel baharatlarla hazırlanan ızgara köfteler"],
  ["Makarnalar", "Şefin elinden İtalyan usulü makarnalar"],
  ["Salatalar", "Hafif ve doyurucu taze salatalar"],
  ["Çorbalar", "Günün her saatine sıcacık çorbalar"],
  ["Başlangıçlar", "Yemeğe güzel bir başlangıç için atıştırmalıklar"],
  ["Tatlılar", "Yemeğin üstüne tatlı bir kapanış"],
  ["İçecekler", "Soğuk içecekler, ayran ve su"],
  ["Çocuk Dünyası", "Minikler için özel hazırlanmış menüler"]
];
// ---------------- Fotoğraflar ----------------
// Hoca "sitedeki resimleri veya benzerlerini kullanın" dedi. Bu yüzden ürün
// fotoğrafları gerçek Tavuk Dünyası Online Sipariş sitesinden alındı ve
// public/img/urunler/ klasörüne kondu. Liste: kategori → [gerçek ürün adı, dosya adı]
const FOTOGRAFLAR: Record<string, [ad: string, dosya: string][]> = {
  "menuler": [["Churros Patates'i Abartıyoruz Menüsü", "churros-patates-i-abartiyoruz-menusu.png"], ["Churros Patates'i Daha Da Abartıyoruz Menüsü", "churros-patates-i-daha-da-abartiyoruz-menusu.png"], ["Akılalmaz Lezzet Üçlüsü Menü", "akilalmaz-lezzet-uclusu-menu.png"], ["Dört Dörtlük Menü", "dort-dortluk-menu.png"], ["Lezzet İkilisi Menü", "lezzet-i-kilisi-menu.png"], ["Lezzette Tek Menü", "lezzette-tek-menu.png"], ["Maç Menüsü", "mac-menusu.png"], ["Mucidinden Menü", "mucidinden-menu.png"], ["Schnitzel Menü", "schnitzel-menu.png"], ["Şefin Menüsü", "sefin-menusu.png"]],
  "makarnalar": [["Linguine Alfredo", "linguine-alfredo.png"], ["Linguine Napoliten", "linguine-napoliten.png"], ["Linguine Schnitzel", "linguine-schnitzel.png"], ["Penne Alfredo", "penne-alfredo.png"], ["Penne Napoliten", "penne-napoliten.png"], ["Penne Schnitzel", "penne-schnitzel.png"]],
  "tavuklar": [["The Tavuk", "the-tavuk.png"], ["Tavuk Teriyaki", "tavuk-teriyaki.png"], ["Peynirlim", "peynirlim.png"], ["Alinazik Tavuk", "alinazik-tavuk.png"], ["Bademli Çıtır Schnitzel", "bademli-citir-schnitzel.png"], ["Baharatlım", "baharatlim.png"], ["Barbeküs", "barbekus.png"], ["Café de Paris Soslu Tavuk", "cafe-de-paris-soslu-tavuk.png"], ["Chili Lokumu", "chili-lokumu.png"], ["Efsane Buffalo", "efsane-buffalo.png"], ["Fülfül", "fulful.png"], ["Kekiklim", "kekiklim.png"], ["Kendini Beğenmiş Tavuk", "kendini-begenmis-tavuk.png"], ["Közlüce", "kozluce.png"], ["Kremantar", "kremantar.png"], ["Labiate", "labiate.png"], ["Mucidinden Soslu Tavuk", "mucidinden-soslu-tavuk.png"], ["Sriracha Soslu Tavuk", "sriracha-soslu-tavuk.png"], ["Şefin Tavası", "sefin-tavasi.png"]],
  "kofteler": [["Kendini Beğenmiş Köfte", "kendini-begenmis-kofte.png"], ["Mangal Köfte", "mangal-kofte.png"]],
  "salatalar": [["Çıtır Tavuklum", "citir-tavuklum.png"], ["Humuslu Falafel Salata", "humuslu-falafel-salata.png"], ["Schnitzel Salata", "schnitzel-salata.png"], ["Sezarım Tavuklum", "sezarim-tavuklum.png"], ["Şefin Salatası", "sefin-salatasi.png"]],
  "baslangiclar": [["Churros Patates", "churros-patates.png"], ["Falafel", "falafel.png"], ["Humus", "humus.png"], ["Peynir Çubukları", "peynir-cubuklari.png"], ["Peynirli Patates Topları", "peynirli-patates-toplari.png"], ["Çıtır Tavuk Küpleri", "citir-tavuk-kupleri.png"], ["Karışık Başlangıç Tabağı", "karisik-baslangic-tabagi.png"], ["Alinazik", "alinazik.png"], ["Beğendi", "begendi.png"], ["Beş Baharatlı Patates", "bes-baharatli-patates.png"], ["Klasik Patates", "klasik-patates.png"]],
  "corbalar": [["Domates Çorbası", "domates-corbasi.png"], ["Mercimek Çorbası", "mercimek-corbasi.png"], ["Tavuk Suyu Çorbası", "tavuk-suyu-corbasi.png"]],
  "tatlilar": [["Pastel de Nata", "pastel-de-nata.png"], ["Fındıklı Fırın Sütlaç", "findikli-firin-sutlac.png"], ["Tiramisu", "tiramisu.png"]],
  "icecekler": [["Portakal Suyu", "portakal-suyu.png"], ["Limonata", "limonata.png"], ["Karadut Suyu", "karadut-suyu.png"], ["Çilekli Limonata", "cilekli-limonata.png"], ["7up", "7up.png"], ["Ayran", "ayran.jpg"], ["Soda", "soda.png"], ["Su", "su.png"], ["Lipton Ice Tea Limon", "lipton-ice-tea-limon.png"], ["Lipton Ice Tea Şeftali", "lipton-ice-tea-seftali.png"], ["Pepsi 1 L", "pepsi-1-l.png"], ["Pepsi Kutu", "pepsi-kutu.png"], ["Pepsi Zero", "pepsi-zero.png"], ["Tropicana", "tropicana.png"]],
  "cocuk-dunyasi": [["Neşeli Tavuklum", "neseli-tavuklum.png"], ["Sevimli Köftem", "sevimli-koftem.png"]],
};
const foto = (dosya: string) => `/img/urunler/${dosya}`;

const kategoriler: Category[] = KATEGORI_LISTESI.map(([name, description], i) => ({
  id: i + 1,
  slug: slugYap(name),
  name,
  description,
  image: foto(FOTOGRAFLAR[slugYap(name)]![0]![1]),
  order: i + 1
}));
const kat = (ad: string) => kategoriler.find(k => k.name === ad)!;

// ---------------- Markalar (8) ----------------
const MARKA_LISTESI: [string, string][] = [
  ["Tavuk Dünyası", "Izgara tavuk tabaklarıyla bilinen restoran zinciri"],
  ["Şefin Makarnaları", "Tavuk Dünyası mutfağının makarna serisi"],
  ["Pepsi", "Gazlı içecekler"],
  ["Yedigün", "Meyveli gazlı içecekler"],
  ["Lipton", "Soğuk çay çeşitleri"],
  ["Erikli", "Doğal kaynak suyu"],
  ["Sütaş", "Ayran ve süt ürünleri"],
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
const YAN_URUN: ProductVariant[] = [
  { id: "pilav", name: "Pilav ile", extraPrice: 0 },
  { id: "patates", name: "Patates ile", extraPrice: 0 },
  { id: "buyuk", name: "Büyük porsiyon", extraPrice: 65 }
];
const ICECEK_SECIMI: ProductVariant[] = [
  { id: "pepsi", name: "Pepsi", extraPrice: 0 },
  { id: "yedigun", name: "Yedigün", extraPrice: 0 },
  { id: "ayran", name: "Ayran", extraPrice: 0 },
  { id: "lipton", name: "Lipton Ice Tea", extraPrice: 10 }
];
const BOY: ProductVariant[] = [
  { id: "normal", name: "Normal", extraPrice: 0 },
  { id: "buyuk", name: "Büyük", extraPrice: 35 }
];

// ---------------- Ürünler (100) ----------------
// [ad, fiyat, kalori, kısa açıklama, marka]
type Satir = [string, number, number, string, string?];
const URUNLER: Record<string, { varyant: ProductVariant[]; satirlar: Satir[] }> = {
  Menüler: {
    varyant: ICECEK_SECIMI,
    satirlar: [
      ["Churros Patates'i Abartıyoruz Menüsü", 765, 1450, "Tavuk tabağı, churros patates ve kutu içecek bir arada."],
      ["Churros Patates'i Daha Da Abartıyoruz Menüsü", 1156, 2600, "İki tavuk tabağı, churros patates ve litrelik içecek."],
      ["Dört Dörtlük Menü", 2100, 4800, "Dört kişilik tavuk keyfi ve litrelik içecek."],
      ["İkili Menü", 1080, 2300, "İki tabak tavuk, iki içecek; paylaşmanın en lezzetli hali."],
      ["Aile Menüsü", 1890, 4200, "Kalabalık sofralar için tavuk, köfte ve başlangıçlar."],
      ["Öğle Menüsü Tavuk", 450, 980, "Öğle arasına hızlı ve doyurucu bir tavuk tabağı."],
      ["Öğle Menüsü Köfte", 470, 1020, "Izgara köfte, pilav ve içecekle öğle molası."],
      ["Makarna Menü", 520, 1150, "Dilediğin makarna, yanında salata ve içecek."],
      ["Salata Menü", 440, 690, "Hafif bir öğün isteyenlere salata ve ayran."],
      ["Doyuran Menü", 690, 1600, "Büyük porsiyon tavuk, patates ve içecek."],
      ["Paylaşım Menüsü", 980, 2100, "Başlangıç tabağı ve iki ana yemekten oluşan menü."],
      ["Öğrenci Menüsü", 390, 900, "Uygun fiyatlı tavuk tabağı ve içecek."],
      ["Hafta Sonu Menüsü", 1250, 2800, "Hafta sonuna özel tavuk, köfte ve tatlı üçlüsü."]
    ]
  },
  Tavuklar: {
    varyant: YAN_URUN,
    satirlar: [
      ["The Tavuk", 525, 820, "Sadeliği sevenler için baharatlı ızgara tavuk."],
      ["Peynirlim", 525, 910, "Üzerinde eriyen peynirlerle ızgara tavuk."],
      ["Tavuk Teriyaki", 525, 860, "Tatlı ve tuzlu teriyaki sosuyla Uzak Doğu esintisi."],
      ["Bi'Köri", 525, 880, "Köri soslu, yumuşacık tavuk parçaları."],
      ["Café de Paris Soslu Tavuk", 525, 900, "Tereyağlı ve otlu Fransız sosuyla tavuk."],
      ["Bademli Çıtır Schnitzel", 535, 980, "Bademli kaplamasıyla çıtır çıtır tavuk göğsü."],
      ["Kekikli Tavuk", 495, 790, "Kekik ve zeytinyağıyla marine edilmiş tavuk."],
      ["Barbekü Soslu Tavuk", 510, 870, "İsli barbekü sosuyla ızgara tavuk."],
      ["Mantarlı Tavuk", 515, 850, "Sotelenmiş mantarlı sosla tavuk."],
      ["Kremalı Tavuk", 515, 940, "Kremalı beyaz sosla yumuşak tavuk."],
      ["Acılı Tavuk", 505, 830, "Acı sevenler için kırmızı biberli sos."],
      ["Ballı Hardallı Tavuk", 515, 860, "Bal ve hardalın tatlı-ekşi uyumu."],
      ["Meksika Soslu Tavuk", 520, 870, "Biber, mısır ve fasulyeli Meksika sosu."],
      ["Fesleğenli Tavuk", 505, 810, "Taze fesleğen ve domates sosuyla tavuk."],
      ["Tavuk Şiş", 485, 760, "Şişte pişen marine tavuk parçaları."],
      ["Izgara Tavuk Göğsü", 475, 640, "Sade ızgara tavuk göğsü, hafif bir seçenek."],
      ["Çıtır Tavuk", 495, 990, "Altın renginde kızarmış çıtır tavuk."],
      ["Tavuk Fajita", 530, 890, "Renkli biberlerle sotelenmiş fajita tavuk."],
      ["Limonlu Tavuk", 495, 780, "Limon ve karabiberle ferah bir lezzet."],
      ["Sarımsaklı Tavuk", 505, 820, "Sarımsaklı tereyağı sosuyla tavuk."]
    ]
  },
  Köfteler: {
    varyant: YAN_URUN,
    satirlar: [
      ["Izgara Köfte", 545, 920, "Közde pişen klasik ızgara köfte."],
      ["Kaşarlı Köfte", 565, 1010, "İçinde eriyen kaşarıyla köfte."],
      ["Kremalı Mantarlı Köfte", 575, 1050, "Köfte ve kremalı mantar sosunun buluşması."],
      ["Barbekü Köfte", 560, 990, "Barbekü soslu ızgara köfte."],
      ["Acılı Köfte", 555, 960, "Pul biberli, acı sevenlere köfte."],
      ["Peynirli Köfte", 565, 1000, "Beyaz peynirle zenginleşen köfte."],
      ["Domates Soslu Köfte", 550, 940, "Ev usulü domates soslu köfte."],
      ["Köfte Burger", 495, 1080, "Izgara köfteli, bol malzemeli burger."]
    ]
  },
  Makarnalar: {
    varyant: BOY,
    satirlar: [
      ["Linguine Alfredo", 375, 880, "Kremalı Alfredo sosuyla linguine.", "Şefin Makarnaları"],
      ["Linguine Napoliten", 375, 720, "Domates ve fesleğenli klasik sos.", "Şefin Makarnaları"],
      ["Linguine Schnitzel", 375, 960, "Pesto soslu makarna ve çıtır schnitzel.", "Şefin Makarnaları"],
      ["Penne Arrabbiata", 365, 740, "Acılı domates soslu penne.", "Şefin Makarnaları"],
      ["Penne Pesto", 365, 810, "Fesleğenli pesto sosuyla penne.", "Şefin Makarnaları"],
      ["Mantarlı Fettuccine", 385, 850, "Kremalı mantar soslu fettuccine.", "Şefin Makarnaları"],
      ["Spagetti Bolonez", 395, 900, "Kıymalı bolonez sosuyla spagetti.", "Şefin Makarnaları"],
      ["Tavuklu Kremalı Penne", 395, 920, "Tavuk parçaları ve kremalı sos.", "Şefin Makarnaları"]
    ]
  },
  Salatalar: {
    varyant: [],
    satirlar: [
      ["Tavuklu Sezar Salata", 395, 560, "Izgara tavuk, kruton ve sezar sos."],
      ["Akdeniz Salata", 345, 380, "Zeytin, beyaz peynir ve taze yeşillikler."],
      ["Ton Balıklı Salata", 385, 450, "Ton balığı, mısır ve mevsim yeşillikleri."],
      ["Kinoalı Salata", 365, 410, "Kinoa, nar ve taze nane."],
      ["Çıtır Tavuklu Salata", 405, 620, "Çıtır tavuk parçalarıyla doyurucu salata."],
      ["Hellimli Salata", 395, 520, "Izgara hellim peyniri ve roka."],
      ["Mevsim Salata", 245, 180, "Günün taze sebzeleriyle hafif salata."],
      ["Ballı Hardallı Tavuk Salata", 405, 590, "Ballı hardal soslu tavuklu salata."]
    ]
  },
  Çorbalar: {
    varyant: [],
    satirlar: [
      ["Domates Çorbası", 145, 210, "Kremalı ve sıcacık domates çorbası."],
      ["Mercimek Çorbası", 145, 230, "Limonuyla klasik mercimek çorbası."],
      ["Tavuk Suyu Çorbası", 155, 190, "Şehriyeli tavuk suyu çorbası."],
      ["Ezogelin Çorbası", 145, 240, "Bulgurlu, naneli ezogelin."],
      ["Mantar Çorbası", 155, 220, "Kremalı mantar çorbası."]
    ]
  },
  Başlangıçlar: {
    varyant: BOY,
    satirlar: [
      ["Patates Kızartması", 145, 420, "Altın renginde çıtır patates."],
      ["Churros Patates", 175, 480, "Tırtıklı, baharatlı churros patates."],
      ["Soğan Halkası", 165, 390, "Çıtır kaplamalı soğan halkaları."],
      ["Çıtır Tavuk Parçaları", 245, 560, "Soslarıyla çıtır tavuk parçaları."],
      ["Mozzarella Stick", 215, 470, "İçi eriyen mozzarella çubukları."],
      ["Sigara Böreği", 185, 410, "Peynirli çıtır sigara böreği."],
      ["Humus", 165, 330, "Tahinli, zeytinyağlı humus."],
      ["Baharatlı Patates", 155, 440, "Özel baharat karışımlı elma dilim patates."],
      ["Nugget 6'lı", 195, 380, "Altı adet tavuk nugget."],
      ["Nugget 9'lu", 265, 570, "Dokuz adet tavuk nugget."]
    ]
  },
  Tatlılar: {
    varyant: [],
    satirlar: [
      ["Sufle", 195, 480, "İçi akışkan sıcak çikolatalı sufle.", "Tatlı Dünyası"],
      ["Cheesecake", 215, 450, "Frambuaz soslu cheesecake.", "Tatlı Dünyası"],
      ["Tiramisu", 215, 430, "Kahveli, kakaolu tiramisu.", "Tatlı Dünyası"],
      ["Brownie", 185, 460, "Cevizli, yoğun çikolatalı brownie.", "Tatlı Dünyası"],
      ["Waffle", 235, 560, "Meyveli ve çikolatalı waffle.", "Tatlı Dünyası"],
      ["Profiterol", 195, 420, "Çikolata soslu profiterol.", "Tatlı Dünyası"],
      ["Fırın Sütlaç", 165, 310, "Üzeri kızarmış fırın sütlaç.", "Tatlı Dünyası"],
      ["Magnolia", 185, 380, "Muzlu ve bisküvili magnolia.", "Tatlı Dünyası"]
    ]
  },
  İçecekler: {
    varyant: [],
    satirlar: [
      ["Pepsi Kutu (33 cl)", 65, 140, "Soğuk kutu Pepsi.", "Pepsi"],
      ["Pepsi (1 L)", 95, 420, "Paylaşmak için litrelik Pepsi.", "Pepsi"],
      ["Pepsi Max Kutu (33 cl)", 65, 2, "Şekersiz Pepsi Max.", "Pepsi"],
      ["7Up Kutu (33 cl)", 65, 130, "Limon aromalı gazlı içecek.", "Pepsi"],
      ["Yedigün Kutu (33 cl)", 65, 150, "Portakal aromalı gazlı içecek.", "Yedigün"],
      ["Yedigün (1 L)", 95, 450, "Litrelik Yedigün.", "Yedigün"],
      ["Lipton Ice Tea Şeftali", 70, 90, "Şeftalili soğuk çay.", "Lipton"],
      ["Lipton Ice Tea Limon", 70, 90, "Limonlu soğuk çay.", "Lipton"],
      ["Erikli Su (500 ml)", 25, 0, "Doğal kaynak suyu.", "Erikli"],
      ["Erikli Su (1,5 L)", 40, 0, "Büyük boy kaynak suyu.", "Erikli"],
      ["Ayran (300 ml)", 45, 110, "Köpüklü ayran.", "Sütaş"],
      ["Ayran (1 L)", 85, 360, "Litrelik ayran.", "Sütaş"],
      ["Limonata", 75, 160, "Ev yapımı taze limonata."],
      ["Soda", 35, 0, "Sade maden suyu."],
      ["Portakal Suyu", 85, 120, "Taze sıkılmış portakal suyu."]
    ]
  },
  "Çocuk Dünyası": {
    varyant: ICECEK_SECIMI,
    satirlar: [
      ["Çocuk Menü Nugget", 295, 620, "Nugget, patates, içecek ve sürpriz oyuncak."],
      ["Çocuk Menü Köfte", 315, 680, "Mini köfteler, patates ve içecek."],
      ["Çocuk Menü Makarna", 285, 590, "Domates soslu makarna ve içecek."],
      ["Çocuk Menü Tavuk", 305, 640, "Mini ızgara tavuk, pilav ve içecek."],
      ["Çocuk Menü Schnitzel", 315, 700, "Çıtır schnitzel, patates ve içecek."]
    ]
  }
};

const urunler: Product[] = [];
for (const [kategoriAdi, { varyant, satirlar }] of Object.entries(URUNLER)) {
  const k = kat(kategoriAdi);
  const fotolar = FOTOGRAFLAR[k.slug]!;
  satirlar.forEach(([name, price, calories, description, markaAdi], i) => {
    // Adı birebir aynı olan gerçek ürün varsa onun fotoğrafı, yoksa sıradaki fotoğraf
    const ayni = fotolar.findIndex(([ad]) => ad.toLocaleLowerCase("tr") === name.toLocaleLowerCase("tr"));
    const sira = ayni >= 0 ? ayni : i % fotolar.length;
    const indirimli = rastgele() < 0.18;
    const puan = Math.round((3.6 + rastgele() * 1.4) * 10) / 10;
    urunler.push({
      id: urunler.length + 1,
      slug: slugYap(name),
      name,
      description,
      price,
      oldPrice: indirimli ? Math.round(price * 1.2 / 5) * 5 : null,
      categoryId: k.id,
      brandId: marka(markaAdi ?? "Tavuk Dünyası").id,
      images: [foto(fotolar[sira]![1]), foto(fotolar[(sira + 1) % fotolar.length]![1])],
      variants: varyant,
      rating: puan,
      reviewCount: Math.floor(5 + rastgele() * 240),
      calories,
      isNew: i < 2 && rastgele() < 0.7,
      isPopular: rastgele() < 0.3,
      tags: [k.name.toLocaleLowerCase("tr"), ...(indirimli ? ["indirim"] : [])]
    });
  });
}

// ---------------- Kampanyalar ----------------
const KAMPANYA_GORSELI = ["/img/bannerlar/banner-1.jpg", "/img/bannerlar/banner-2.jpg", "/img/bannerlar/banner-5.jpg", foto("mercimek-corbasi.png")];
const urunId = (ad: string) => urunler.find(u => u.name === ad)!.id;
const kampanyalar: Campaign[] = [
  { title: "Yılbaşı Menüleri", description: "Yılbaşına özel menülerde %20 indirim.", discountPercent: 20,
    productIds: ["Aile Menüsü", "Dört Dörtlük Menü", "Paylaşım Menüsü"].map(urunId), validUntil: "2026-12-31" },
  { title: "Makarna Günleri", description: "Bütün Şefin Makarnaları'nda %15 indirim.", discountPercent: 15,
    productIds: urunler.filter(u => u.brandId === marka("Şefin Makarnaları").id).map(u => u.id), validUntil: "2027-01-15" },
  { title: "Tatlıya Tatlı", description: "Tatlılarda ikincisine %50 indirim.", discountPercent: 50,
    productIds: urunler.filter(u => u.categoryId === kat("Tatlılar").id).map(u => u.id), validUntil: "2027-01-31" },
  { title: "Çorba Mevsimi", description: "Kış boyunca çorbalarda %10 indirim.", discountPercent: 10,
    productIds: urunler.filter(u => u.categoryId === kat("Çorbalar").id).map(u => u.id), validUntil: "2027-02-28" }
].map((c, i) => ({ id: i + 1, slug: slugYap(c.title), image: KAMPANYA_GORSELI[i]!, ...c }));

// ---------------- Bannerlar (ana sayfa slider) ----------------
const bannerlar: Banner[] = [
  { title: "Yeni Yıl!", subtitle: "Yılbaşı menülerinde %20 indirim", link: "/kampanyalar", color: "#96004B" },
  { title: "Şefin Tavuklu Makarnaları", subtitle: "Yeni linguine çeşitleri menüde", link: "/marka/sefin-makarnalari", color: "#FF3C00" },
  { title: "Churros Patates", subtitle: "Abartıyoruz menüsüyle tanış", link: "/kategori/menuler", color: "#5B2A86" },
  { title: "Köfte Severlere", subtitle: "Mangal ve Kendini Beğenmiş Köfte", link: "/kategori/kofteler", color: "#B3541E" },
  { title: "Tatlıya Tatlı", subtitle: "İkinci tatlıya %50 indirim", link: "/kategori/tatlilar", color: "#7A1F3D" }
].map((b, i) => ({ id: i + 1, image: `/img/bannerlar/banner-${i + 1}.${i === 2 ? "png" : "jpg"}`, ...b }));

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
