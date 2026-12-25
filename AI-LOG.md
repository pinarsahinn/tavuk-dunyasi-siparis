# AI-LOG — Yapay zeka kullanım kaydı

Bu projede **Claude Code** (Anthropic, model: Claude Opus) kodlama ajanı olarak kullanıldı. Yapay zekanın yazdığı commit'lerde `Co-Authored-By: Claude` satırı vardır.

Her kayıtta şunlar yazıyor: ne istendi, yapay zeka ne üretti, nasıl kontrol edildi, neyin düzeltilmesi gerekti.

---

### 1. Gereksinimlerin analizi — 20.12.2026
- **İstek:** Hocanın gönderdiği gereksinim PDF'ini okuyup önceki projemle (tavukdunyasi.com kopyası, Vue + Vite) karşılaştırması.
- **Çıktı:** Eksikler listesi: Nuxt, TypeScript, Pinia, Express, Firebase, Atomic Design ve sayfa sayıları önceki projede yoktu.
- **Karar:** Yeni proje sıfırdan kuruldu. Hedef olarak Tavuk Dünyası Online Sipariş sitesi seçildi, çünkü e-ticaret akışı orada.
- **Kontrol:** Sitenin gerçekte olmayan özellikleri (favori, yorum, filtre, marka sayfası) README'de "bizim eklediğimiz" diye belirtildi.

### 2. Proje iskeleti — 20.12.2026
- **İstek:** Nuxt 3 + Pinia + TypeScript strict kurulumu, `routeRules` ile SSR/SSG/CSR ayrımı.
- **Çıktı:** `package.json`, `nuxt.config.ts`, `tsconfig.json`, `.gitignore`, `.env.example`.
- **Kontrol:** `npm install` ve `nuxt prepare` hatasız çalıştı.

### 3. Tipler ve veri üretimi — 20.12.2026
- **İstek:** Merkezi tipler ve en az 100 ürün, 10 kategori, 8 marka.
- **Çıktı:** `types/index.ts` (24 tip/arayüz), `server-api/scripts/veri-uret.ts` ile JSON verisi.
- **Kontrol:** Ürün slug'larının benzersiz olduğu ve sayıların tuttuğu script çıktısından doğrulandı.
- **Not:** Açıklamalar ve fiyatlar uydurmadır, gerçek siteden kopyalanmadı.

### 4. Görseller — 20.12.2026
- **İstek:** Telif sorunu olmayan ürün/kategori/banner görselleri.
- **Çıktı:** `server-api/scripts/gorsel-uret.ts` ile basit SVG çizimler ve kendi logomuz.
- **Kontrol:** Gerçek sitenin logosu veya fotoğrafı kullanılmadı.

### 5. Express API — 20.12.2026
- **İstek:** En az 12 endpoint, en az 2'si filtre/sıralama/sayfalamalı. json-server yasak.
- **Çıktı:** `server-api/index.ts`: 16 GET endpoint, tek tip hata yanıtı.
- **Kontrol:** Her endpoint curl ile denendi; 404 ve 400 durumları da test edildi.

### 6. Atomlar, store'lar, composable'lar, middleware — 20.12.2026
- **Çıktı:** 18 atom, 6 store, 8 composable, 3 middleware, Firebase eklentisi.
- **Sorun 1:** `AppButton` atomu `AppSpinner` atomunu kullanıyordu; bu "atom başka bileşen kullanmaz" kuralına aykırı. Dönen çember kendi CSS'iyle yazıldı.
- **Sorun 2:** `vue-tsc` iki tip hatası verdi (form hata nesnesi, localStorage kaydı). Düzeltildi, tip kontrolü 0 hata.

### 7. Firebase ve demo modu — 20.12.2026
- **İstek:** Firebase Auth + Firestore. Ama anahtarlar ajana verilmeyecek.
- **Çıktı:** Firebase ayarı `.env`'den okunuyor. `.env` yoksa veriler localStorage'a yazılıyor (demo modu). Demo modunda şifreler SHA-256 özeti olarak saklanıyor. `firestore.rules`: herkes sadece kendi kaydını görür.
- **Not:** Firebase projesini öğrenci kendisi oluşturacak; yapay zeka hesap açmadı, anahtar görmedi.

### 8. Moleküller ve organizmalar — 20.12.2026
- **Çıktı:** 23 molekül (ProductCard, SearchBar, FormField, ModalShell...), 20 organizma (SiteHeader, MiniCart, FilterSidebar, QuickViewModal...).
- **Kontrol:** Moleküllerin hiçbiri store kullanmıyor (prop/emit). `vue-tsc` 0 hata.

### 9. Sayfalar ve layout'lar — 20.12.2026
- **Çıktı:** 4 layout, 29 sayfa dosyası; iç içe `/hesabim` rotası; 3 adımlı ödeme.
- **Sorun:** Kategori sayfası 500 hatası verdi. Kategori bilgisi ve ürün listesi aynı `useFetch` anahtarını kullanıyordu, biri ötekinin verisini eziyordu. Anahtar değiştirildi.

### 10. Tarayıcıda uçtan uca test — 20.12.2026
- **Yapılan:** Uygulama içi tarayıcıda test edildi: üye ol → varyantlı ürünü sepete ekle → adres ekle → teslimat → test kartıyla ödeme → sipariş onayı → Hesabım'da sipariş, favori, yorum.
- **Bulunan hatalar:**
  1. Hızlı önizlemede "Sepete Ekle" çalışmıyordu. Pencere kapanınca seçilen varyant da siliniyordu. Seçim, pencere kapanmadan önce kopyalandı.
  2. Sayfa değişince mini sepet açık kalıyordu. Sayfa değişiminde pencereler otomatik kapanacak şekilde düzeltildi.
  3. Sipariş onayı sayfasında butonlar dev boyuttaydı. Sayfanın `.orta` CSS sınıfı butonun `orta` boyut sınıfıyla çakışıyordu; sınıf adları değiştirildi.
  4. Ana sayfada hidrasyon uyarısı vardı: favori kalpleri sunucuda boş, tarayıcıda dolu çiziliyordu. Kalpler sayfa yüklendikten sonra dolduruluyor.
  5. Telefonda header 3 satıra bölünüyordu; düzeltildi.
- **Kontrol:** Kart numarasının localStorage'a yazılmadığı ayrıca kontrol edildi.

### 11. Derleme — 20.12.2026
- **Yapılan:** `nuxt build` ve `nuxt generate` çalıştırıldı.
- **Sonuç:** İkisi de başarılı; generate 278 sayfa üretti (API açıkken).

### 12. Dokümantasyon — 20.12.2026
- **Çıktı:** README (site seçimi, kurulum, klasör yapısı, render tablosu, sayfa listesi, bilinen eksikler), AGENTS.md, bu dosya.
- **Kontrol:** README'deki sayılar (bileşen, endpoint, tip) dosyalardan sayılarak doğrulandı.

### 13. Gerçek fotoğraflar — 22.12.2026
- **İstek:** SVG çizimler kötü görünüyordu. Hoca sınıf grubunda "web sitesindeki resimleri veya benzerlerini almalısınız" dedi; orijinal fotoğrafların kullanılması istendi.
- **Önce denenen:** Wikimedia Commons'tan ücretsiz lisanslı benzer fotoğraflar arandı. Hocanın mesajından sonra bu yoldan vazgeçildi.
- **Çıktı:** Tarayıcıda gerçek sitenin kategori sayfaları açıldı, resim adresleri toplandı, 75 ürün fotoğrafı ve 5 slider resmi bir kez indirildi (~10 MB). `veri-uret.ts` her ürüne fotoğraf atıyor: adı birebir aynıysa o ürünün fotoğrafı, değilse kendi kategorisinden sıradaki fotoğraf. Kategori ve kampanya resimleri de bu fotoğraflardan seçildi.
- **Kontrol:** 3 fotoğrafın adresi özel karakter yüzünden inmedi, onlar listeden çıkarıldı. Sitenin beyaz logosu beyaz başlıkta görünmediği için kendi logomuz kaldı. Sayfalarda kırık resim kalmadı (`og:image` varsayılanı da düzeltildi). Tip kontrolü geçti.


### 14. Gerçek ürün adları — 22.12.2026
- **İstek:** Ürün adları uydurmaydı, fotoğraflarla tutmuyordu; adların da gerçek sitedeki gibi olması istendi.
- **Çıktı:** Eksik 11 fotoğraf da indirildi; gerçek sitedeki 86 ürünün hepsi ad + fotoğraf olarak eklendi. 100'e tamamlamak için 14 "… Menü" ürünü eklendi. Markalar gerçek ürünlere göre değişti (Yedigün, Erikli, Sütaş yerine 7Up, Damla, Tropicana). Her ürün artık yalnızca kendi fotoğrafını gösteriyor.
- **Not:** Açıklamalar, fiyatlar ve kaloriler yine bizim yazdığımız uydurma değerlerdir.
- **Kontrol:** 12 sayfa 200 döndü, 72 resim adresinde kırık yok, tip kontrolü geçti.

### 15. Firebase bağlantısı — 22.12.2026
- **İstek:** Siteyi demo modundan çıkarıp gerçek Firebase'e bağlamak.
- **Yapılan:** Firebase projesini (Spark, ücretsiz plan), web uygulamasını, Email/Password girişini ve Firestore veritabanını öğrenci kendi hesabında açtı; `firestore.rules` kurallarını kendisi yapıştırıp yayınladı. Ajan her adımı tarif etti.
- **Dürüst not:** Öğrenci yapılandırma ekranının fotoğrafını yanlışlıkla sohbete gönderdi, sonra `.env` dosyasını ajanın doldurmasını istedi. Ajan değerleri panodan okuyup `.env`'ye yazdı. `.env` git'e eklenmez. Bu web anahtarı zaten tarayıcıya giden, herkese açık bir değerdir; asıl koruma Firestore kurallarıdır.
- **Kontrol:** Site açılışta Firebase projesini görüyor (demo modu mesajı yok). Öğrenci deneme üyeliği oluşturdu.

### 16. Ana sayfayı gerçek siteye benzetme — 22.12.2026
- **İstek:** Öğrenci iki ekranı yan yana gösterdi; ana sayfanın gerçek siteyle aynı görünmesi istendi.
- **Önce yapılan:** Tarayıcıda gerçek sitenin ana sayfası ve kategori sayfası incelendi (renkler, yazı tipi, düzen).
- **Çıktı:**
  - Başlık her sayfada bordo ve beyaz logolu oldu. Ana sayfada geniş ekranda slider'ın üstüne biniyor.
  - Slider kenardan kenara uzatıldı; iki yanda oklar, altta noktalar var. Resim sayısı 11'e çıktı.
  - Mor kategori çubuğu kaldırıldı. Yerine tabak resimli, oklu kategori şeridi geldi (ana sayfa ve kategori sayfası).
  - Ana sayfada gerçek sitenin öne çıkardığı 18 ürün gösteriliyor. Kategori sırası gerçek siteyle aynı.
- **Kasıtlı fark:** Baton yazı tipi lisanslı olduğu için kopyalanmadı, benzer bir sistem yazı tipi kullanıldı.
- **Kontrol:** Tip kontrolü geçti. Masaüstünde (1280px) ve telefonda (375px) bakıldı. Kategoriye gidip ana sayfaya dönme ve slider okları çalışıyor. Temiz yüklemede hata ve hidrasyon uyarısı yok.

### 17. Favicon ve footer — 22.12.2026
- **İstek:** Öğrenci, favicon ve footer'ın gerçek siteden farklı olduğunu fark etti ve düzeltilmesini istedi.
- **Önce yapılan:** Tarayıcıda gerçek sitenin footer'ı incelendi (renkler, yazı boyutları, düzen).
- **Çıktı:**
  - Gerçek sitenin favicon'u kullanılıyor.
  - Footer iki banttan oluşuyor. Üstte bordo bant var: solda "En Sevilen" resmi, ortada büyük harfli linkler. Altta koyu bordo bant var: telif yazısı, telefon ve sosyal medya ikonları.
- **Kasıtlı fark:** Gerçek sitenin sağ köşesindeki ETBİS karekodu bir şirkete ait resmî kayıt olduğu için kopyalanmadı. Yerine "eğitim projesidir" notu konuldu.
- **Kontrol:** Tip kontrolü geçti. Masaüstünde ve telefonda bakıldı. Kırık resim yok.

### 18. Kategori sayfası ve ürün kartları — 22.12.2026
- **İstek:** Öğrenci iki siteyi yan yana koyup farkları buldu: kategori şeridi farklı, kartlarda göz ikonu var, kart ve buton boyutları farklı, "yeni" etiketi farklı görünüyor ve yeni olmayan ürünlerde de çıkıyor (rastgele verilmiş), gerçek sitede "Önerilen" kutusu ve soldaki kategori kutusu yok.
- **Öğrencinin yakaladığı hata:** "yeni" etiketleri veri betiğinde rastgele dağıtılmıştı. Yapay zekâ bunu fark etmemişti.
- **Çıktı:**
  - Gerçek sitedeki 4 "yeni" ve 5 "popüler" etiketi tek tek bakılarak veriye yazıldı; rastgele etiket ve rastgele indirimler kaldırıldı. Yeni tip: `ProductBadge`.
  - Kart ölçüleri gerçek siteden alındı (3 sütun, 16px boşluk, 22px ad, 42px fiyat, 48px buton); etiket gerçek sitedeki turuncu kıvrımlı şekilde.
  - Kategori şeridi 6'lı oldu; seçilinin altında kırmızı çizgi, altında noktalar var.
  - Soldaki filtre kutusu ve "Önerilen" kutusu kaldırıldı. Hocanın istediği filtre ve sıralama, "Filtrele / Sırala" butonunun açtığı çekmeceye taşındı. Kalp ve göz düğmeleri sadece fare kartın üstüne gelince görünüyor.
- **Kontrol:** Tip kontrolü geçti. Masaüstü (1440px, 1280px) ve telefonda (375px) bakıldı, çekmece açılıyor, konsolda hata yok.

### 19. Header, footer, arama ve kategori şeridi — 22.12.2026
- **İstek:** Öğrenci ekran görüntüleriyle gösterdi: header ve footer boyutları gerçek siteden farklı, kategori şeridi farklı kayıyor, arama kutusu gerçek sitedeki gibi açılmıyor, "yeni" yazısının yazı tipi hâlâ yanlış.
- **Önce yapılan:** Gerçek sitede header, footer ve açık arama kutusunun ölçüleri tarayıcıda ölçüldü.
- **Çıktı:**
  - Header: 106px yükseklik, yanlarda 80px boşluk, 140×74 logo, 250×44 arama kutusu, 48px butonlar.
  - Arama: kutuya tıklayınca sola doğru 652px genişliyor, altında resimli ve açıklamalı büyük liste açılıyor. Bunun için API'ye resim ve açıklama eklendi; yeni tip `SearchSuggestion`.
  - Footer: geniş ekranda linkler yan yana (gerçek sitedeki gibi 6 link), 216px + 52px bantlar.
  - Kategori şeridi: her ekranda 6 kategori, oklar birer kategori kaydırıyor, sona gelince başa dönüyor.
  - "yeni" etiketi el yazısı tipiyle (Bradley Hand / Segoe Script). Sitenin kendi yazı tipi (Andre) lisanslı olduğu için kopyalanmadı.
- **Yapay zekânın hatası:** Arama kutusu ilk denemede genişlemedi. Header'daki `.arama` sınıfı, alttaki SearchBar bileşeninin `.arama` sınıfıyla çakışıyordu (scoped CSS üst bileşenden alt bileşenin dış elemanına da uygulanır). Sınıf adı değiştirildi.
- **Kontrol:** Tip kontrolü geçti. Masaüstünde arama, şerit okları ve footer denendi; konsolda hata yok.

### 20. Ürün kartı boyutları — 22.12.2026
- **İstek:** Öğrenci kart (box) boyutlarının hâlâ gerçek siteden farklı olduğunu söyledi ve yapay zekânın aynı hatayı tekrarladığını belirtti.
- **Yapay zekânın hatası:** Daha önce kartın içini (yazı boyutu, buton, resim) ölçmüştü ama kartların **dizilişini** ölçmemişti. Bizde kartlar sabit 3 sütunlu bir ızgaradaydı ve sayfa genişliği 1320px ile sınırlıydı. Gerçek sitede ise:
  - Kartlar ekranın tamamına yayılıyor (iki yanda 24px boşluk) ve ortalanıyor.
  - Kartın yüksekliği sabit 500px.
  - Ekran 1300px'ten darsa satırda 2 kart (her biri %45), 1400px'ten genişse 3 kart (424px). Telefonda tek kart (400px yükseklik).
  - Fare üstüne gelince kart hafifçe büyüyor.
- **Çıktı:** Gerçek sitenin CSS kuralları tarayıcıda okunup aynı kırılımlar uygulandı (`ProductCard.vue`, `main.css`).
- **Kontrol:** 1280, 1440 ve 375 genişlikte iki site yan yana ölçüldü. Kartların konumu ve boyutu aynı çıktı (örneğin 1280'de ikisi de 554×500).

### 21. Arama kutusu taşması — 22.12.2026
- **İstek:** Öğrenci açılan arama kutusunun kesik göründüğünü, gerçek sitedeki gibi olmadığını söyledi.
- **Yapay zekânın hatası:** Kutu açılınca her ekranda sabit 652px'e genişliyordu. Dar ekranda logonun üstüne biniyor ve solda ekranın dışına taşıyordu. Yapay zekâ sadece geniş ekranda denemişti.
- **Çıktı:** Gerçek sitedeki gibi, kutu açılınca en fazla 652px genişliyor ama logonun yanında duruyor. Çarpıya basınca kutu eski boyutuna dönüyor.
- **Kontrol:** 1000 ve 1280 genişlikte denendi.

### 22. Header ve arama kutusu, kendi ekran genişliğinde — 22.12.2026
- **İstek:** Öğrenci iki sitenin ekran görüntüsünü yan yana koyup "aynı mı" diye sordu.
- **Bulunan farklar:**
  - Açılan arama kutusu gerçek sitede logonun bittiği yerden başlayıp butonlara kadar uzanıyor. Kutunun üst köşeleri yuvarlak, altı düz.
  - Gerçek sitede giriş yapılmadan sepet butonu yok.
  - Giriş Yap / Üye Ol butonları bizde birkaç piksel genişti.
  - Ana sayfadaki kategori şeridinin altında gerçek sitede nokta yok; noktalar sadece kategori sayfasında var.
- **Yapay zekânın hatası:** Önceki ölçümler 1280px ekranda yapılmıştı. Öğrencinin ekranı yaklaşık 1300px olduğu için bu sefer o genişlikte iki site yan yana ölçüldü.
- **Çıktı:** Dört fark düzeltildi. Sepet butonu artık giriş yapınca ya da sepette ürün varken görünüyor.
- **Kontrol:** 1300px'te konumlar ölçüldü. Arama kutusu iki sitede de 220. pikselden başlıyor; butonlar 131 ve 114 piksel genişliğinde. Tip kontrolü geçti.

### 23. Telefon görünümü: header ve kategori şeridi — 22.12.2026
- **İstek:** Son kontrolde telefonda gerçek siteden iki görünüm farkı bulundu; öğrenci düzeltilmesini istedi.
- **Ölçülen (gerçek site, 375px ekran):**
  - 77px yükseklikte üst bant, 86×45 logo.
  - Uzun arama kutusu yerine 32px yuvarlak arama ikonu. Dokununca kutu üst bandın tamamını kaplıyor.
  - Giriş Yap ve Üye Ol butonları telefonda da görünüyor (32px yükseklik).
  - Kategori şeridinde ana sayfada 3, kategori sayfasında 2 kategori görünüyor.
- **Çıktı:**
  - Header telefonda bu ölçülere getirildi (`SiteHeader.vue`, `SearchBar.vue`).
  - Şeride `telefondaUc` özelliği eklendi; ana sayfa bunu kullanıyor (`CategoryBar.vue`).
  - Giriş yapmamış kullanıcıda telefonda sepet ikonu gizli, çünkü yer yok. Sepet, ürün eklenince açılan mini sepette görünüyor.
- **Yapay zekânın hatası:** İlk denemede şeritte yine 2 kategori çıktı, çünkü kategori adı dar kutuya sığmayınca kutuyu genişletiyordu. `min-width: 0` ile düzeltildi.
- **Kontrol:** 375px ve 1300px genişlikte ölçüldü; büyük ekranda bir şey bozulmadı. Tip kontrolü geçti.

### 24. Header yüksekliği ve kategori sayfasının üst alanı — 22.12.2026
- **İstek:** Öğrenci header boyutunun hâlâ farklı olduğunu söyledi.
- **Yapay zekânın hatası:** Daha önce sadece iç kutu (`.navbar`, 106px) ölçülmüştü. Gerçek sitede onu saran bordo kutu (`.navbarPr`) altta 10px boşlukla 116px; bu atlanmıştı.
- **Aynı ölçümde bulunan diğer farklar:**
  - Kategori sayfasında yol, başlık ve kategori şeridi ekranın %85'i genişliğinde ortalı; bizde kenara yakındı.
  - Şeridin okları kategori alanının dışında duruyor.
  - Menü ikonunun çizgileri daha kalın ve uçları yuvarlak.
- **Çıktı:** Dördü de düzeltildi (`SiteHeader.vue`, `CategoryBar.vue`, `kategori/[slug].vue`, `Breadcrumb.vue`, `AppIcon.vue`).
- **Kontrol:** 1300px'te iki site ölçüldü:
  - Header iki sitede de 116px.
  - Yol ve başlık iki sitede de 98. pikselden başlıyor.
  - Kategoriler bizde 184, gerçek sitede 185 piksel genişliğinde.
  - Tip kontrolü geçti.

### 25. Tavuk ve köfte tabaklarındaki uydurma seçenekler kaldırıldı — 22.12.2026
- **Öğrencinin fark ettiği:** Ürün sayfasında "Pilav ile / Patates ile / Büyük porsiyon" seçenekleri vardı. Gerçek sitede bu ürünlerde seçenek yok; tabakta makarna olduğu halde "Pilav ile" yazıyordu.
- **Yapay zekânın hatası:** Seçenekleri veri üretirken kendisi uydurmuş, öğrenciye sormamış ve README'deki "eklenen özellikler" listesine de yazmamıştı.
- **Çıktı:** Tavuk ve köfte ürünlerinde seçenek kaldırıldı (`veri-uret.ts`); veri yeniden üretildi. Menülerdeki içecek seçimi ve makarnalardaki boy seçimi kaldı.
- **Kontrol:** The Tavuk sayfasında seçim kutusu yok, Sepete Ekle doğrudan sepete ekliyor.
### 26. Tablet ve telefon görünümü gerçek siteye uyduruldu — 24.12.2026
- **Öğrencinin fark ettiği:** iPad Mini (768px) görünümünde başlık, telefonda da yazı boyutları gerçek siteden farklıydı.
- **Yapay zekânın hatası:** Telefon başlığının sınırını 768px'e koymuştu; gerçek sitede sınır 700px, küçük telefon düzeni 480px.
- **Çıktı:** Başlık, arama kutusu, kategori şeridi, sayfa yolu, başlık ve kart yazıları gerçek sitede ölçülen değerlere göre düzeltildi. "yeni" etiketi artık karttan taşmıyor. Telefonda ana sayfa slider'ı dikey afişleri gösteriyor (11 resim gerçek siteden alındı, `mobileImage` alanı eklendi).
- **Kontrol:** 375, 768 ve 1300px'te ana sayfa ve kategori sayfası, ayrıca 481, 600, 900 ve 1024px'te başlık ölçüldü; yana taşma yok, tip kontrolü temiz.

### 27. Ürün sayfası ve geniş ekran başlığı — 24.12.2026
- **Öğrencinin fark ettiği:** The Tavuk ürün sayfası gerçek siteyle aynı değildi; başlık da daha önce birkaç kez "aynı değil" diye bildirilmişti.
- **Yapay zekânın hatası:** Başlığı yalnızca 1300px genişlikte ölçmüştü. Gerçek sitede 1301px'ten sonra başlık 138px, logo 182×96 oluyor.
- **Çıktı:** Geniş ekran başlığı düzeltildi. Ürün sayfası gerçek yerleşimle yeniden yazıldı: çerçeveli resim, sağda ad, fiyat ve "Siparişe 1 Adet ekle" butonu, altta sekmeler. Gereksinimdeki yorumlar, puan, favori ve benzer ürünler korundu. Telefonda satın alma çubuğu ekranın altında sabit.
- **Kontrol:** 1470, 768 ve 375px'te ölçüldü; adet değişince tutar değişiyor, sepete ekleme çalışıyor, konsolda hata yok, tip kontrolü temiz.

### 28. Karanlık tema ve birim testleri — 25.12.2026
- **İstek:** Öğrenci değerlendirme tablosundaki bonusları görüp karanlık temanın neden olmadığını sordu; karanlık tema ve testlerin eklenmesini istedi.
- **Çıktı:**
  - Menü paneline "Karanlık tema" anahtarı eklendi. Seçim `stores/ui.ts` içinde tutuluyor ve tarayıcıda saklanıyor. Bileşenlerdeki sabit renkler `main.css` değişkenlerine taşındı.
  - Vitest ile 21 test yazıldı: form kuralları, sepet hesapları, API (sayfalama, sıralama, filtre, arama, 404).
- **Yapay zekânın hataları:**
  - İlk kurduğu Vitest sürümü projenin Vite sürümüyle uyumlu değildi ve kilit dosyasındaki başka paketleri değiştirdi. Geri alınıp uyumlu sürüm kuruldu.
  - Bir testte API'nin hata kodunu yanlış tahmin etti (`NOT_FOUND` yerine `PRODUCT_NOT_FOUND`); test düzeltildi.
  - Karanlık temada bordo logonun içindeki çizim kayboluyordu; logo açık renkli bir kutuya alındı.
- **Kontrol:** 21 test ve tip kontrolü geçti. Karanlık temada sayfalar gezilip yazı ile zemin arasındaki kontrast ölçüldü. Açık temanın renklerinin değişmediği eski kodla karşılaştırılarak doğrulandı.

### 29. Teslim listesi ve kurulum denemesi — 25.12.2026
- **İstek:** Öğrenci teslim maddelerinin README'ye ve rapora yazılmasını istedi, `npm install` sorun çıkarır mı diye sordu.
- **Çıktı:** README'ye "Teslim listesi" bölümü eklendi. Gereken Node sürümü "20" yerine "20.19 ve üstü" olarak düzeltildi.
- **Kontrol:** Proje Node 20, 22 ve 24 ile ayrı ayrı boş klasörlere kuruldu; derleme, testler ve site üçünde de çalıştı. Windows'ta denenmedi.
- **Ek istek:** Öğrenci Mac kullandığının ve Windows'ta nasıl açılacağının yazılmasını istedi. README'ye "Mac ve Windows" bölümü, rapora çalışma ortamı eklendi.

---

## Benim (öğrencinin) yaptıklarım

> Bu bölüm, yapay zekânın sorularına verdiğim cevaplardan ve çalışırken ona yazdığım mesajlardan derlendi. Fikirler ve tespitler benimdir; yazıya yapay zekâ döktü.

### Kendi yaptıklarım
- Projeyi başlattım: hedef siteyi ve sitenin "online sipariş" kısmını yapmayı ben seçtim.
- Vue'yu anlamaya çalıştım; yapay zekâdan kodu adım adım anlatmasını istedim.
- Son kullanıcı testi yaptım: siteye üye oldum, siteyi gezip denedim.
- Firebase projesini konsolda kendim açtım, giriş yöntemini açtım ve güvenlik kurallarını yayınladım.
- GitHub'ı daha iyi öğrendim. Projeyi GitHub Desktop ile GitHub'a yükledim ve hocayı depoya ekledim. (Commit'leri yapay zekâ attı.)
- Demo videosunu kendim çektim ve anlattım. Konuşma metninin taslağını yapay zekâ hazırladı.

### Beğenmeyip değiştirttiğim şeyler
- Görseller yanlıştı, gerçek sitedeki orijinal görseller kullanılmamıştı. Gerçek fotoğrafların kullanılmasını istedim.
- Gerçek sitedeki slider ve header yapısı yanlış yapılmıştı. Gerçek siteyle ekran görüntülerini yan yana koyup benzetilmesini istedim.
- Butonlar yanlıştı, CSS özellikleri (renk, boyut, yazı tipi) farklı gelmişti.
- Favicon ve footer da gerçek siteden farklıydı; bunları da fark ettim.
- Kategori sayfasındaki ürün kartlarının boyutları ve açılan arama kutusu gerçek siteyle aynı değildi; düzelttirdim.
- "yeni" etiketi, yeni olmayan ürünlerde de çıkıyordu. Yapay zekâ etiketleri rastgele dağıtmıştı; bunu ben yakaladım.
- Tavuk ürünlerinde "Pilav ile" diye bir seçenek vardı, gerçek sitede böyle bir şey yok. Yapay zekâ uydurmuştu; kaldırttım.
- Site tablette ve telefonda gerçek siteden farklı görünüyordu, yazı boyutları da tutmuyordu. Ekran görüntüleriyle gösterip düzelttirdim.
- Ürün detay sayfası gerçek siteyle aynı değildi; gerçek yerleşime göre yeniden yapıldı.

### Yapay zekâ hakkında gözlemlerim
- Yönlendirmeme rağmen mimariyi yanlış yapabiliyor. Dikkatsiz davranıp dokümandaki (hocanın gereksinim belgesindeki) bilgileri yeterince dikkat etmeden uygulayabiliyor. Örneğin video senaryosunda belgede istenen "gerçek siteyle yan yana karşılaştırma" ilk başta yoktu.
- Verdiğim isteme (prompt) her zaman tam uymuyor.
- Aynı hatayı tekrar edebiliyor. Header için birkaç kez "aynı değil" demem gerekti, çünkü her seferinde tek bir ekran genişliğinde ölçüp bitti sanmıştı.
- Başka ödevlerde de karşılaştım: mantıksız bir durumu sorduğumda, daha önce mantıklı bulduğu şey için "evet, haklısın" diyerek kendisiyle çelişebiliyor. Bu yüzden söylediklerini kontrol etmem gerektiğini öğrendim.
