# AGENTS.md — Yapay zeka ajanı için proje kuralları

Bu dosya, projede çalışan bir yapay zeka kodlama ajanının (ör. Claude Code) uyması gereken kuralları anlatır.

## Proje

Tavuk Dünyası Online Sipariş ön yüz klonu. Eğitim projesidir.
Yığın: Nuxt 3, Vue 3 `<script setup lang="ts">`, TypeScript strict, Pinia, Express (yerel API), Firebase Auth + Firestore.

## Çalıştırma

- `npm run api`: Express API, port 3001
- `npm run dev`: Nuxt, port 3000
- `npm run typecheck`: her değişiklikten sonra çalıştır, **0 hata** olmalı
- `npm test`: birim testleri (Vitest), hepsi geçmeli
- `npm run build` ve `npm run generate` geçmeli (generate için API açık olmalı)

## Kod kuralları

1. **TypeScript strict.** `any` yazılmaz. Veri tipleri yalnızca `types/index.ts` içinde tanımlanır, başka yerde kopyası yapılmaz.
2. **Atomic Design:**
   - `components/atoms/`: başka bileşen import etmez.
   - `components/molecules/`: atomları kullanır, **store'a dokunmaz**, sadece prop ve emit.
   - `components/organisms/`: store ve composable kullanabilir.
   - `layouts/`: veri çekmez.
   - `pages/`: veriyi çeker, parçaları birleştirir.
3. Bileşenler `pathPrefix: false` ile kaydedilir: dosya adı = etiket adı (`AppButton.vue` → `<AppButton>`).
4. API'ye istek her zaman `composables/useProducts.ts` üzerinden. Sayfa içinde elle URL yazılmaz.
5. Firestore/localStorage erişimi her zaman `utils/veriDeposu.ts` üzerinden.
6. Tarayıcıya özel durum (giriş, sepet, favori) SSR sayfalarda `<ClientOnly>` içinde ya da `onMounted` sonrasında gösterilir. Hidrasyon uyuşmazlığı olmamalı.
7. Her sayfada `useSayfaSeo(...)` çağrılır. Kişisel sayfalara `robots: noindex` eklenir.
8. Her veri çeken ekranda yükleniyor, hata ve boş durumları olmalı (`AppSkeleton`/`AppSpinner`, `ErrorState`, `EmptyState`).
9. Formlar `useFormValidation` + `kurallar` ile doğrulanır.
10. Kod yorumları ve arayüz metinleri **Türkçe ve basit** yazılır. Öğrenci kodu sözlü sınavda anlatacak.
11. Scoped CSS'te `AppButton`'ın sınıf adları (`birincil`, `ikincil`, `cizgili`, `turuncu`, `metin`, `kucuk`, `orta`, `buyuk`, `blok`) sayfa/bileşen sınıfı olarak kullanılmaz. Çocuk bileşenin kök elemanına sızar.
12. Renkler bileşende sabit yazılmaz, `assets/css/main.css` değişkenlerinden okunur; yoksa karanlık temada yanlış görünür. Açık zemindeki bordo yazı `--vurgu`, bordo dolgu `--bordo` kullanır.

## Güvenlik ve etik

- `.env` dosyasını **okuma, yazma, commit etme**. Gizli anahtar ajanın bağlamına konmaz. Örnek değerler yalnızca `.env.example` içindedir.
- Kart bilgisi hiçbir yere kaydedilmez ve gönderilmez.
- Hedef sitenin metinleri ve yazı tipi kopyalanmaz. Resimler (ürün, slider, kategori, beyaz logo) hocanın izniyle bir kez alınıp `public/img/` altına kondu; yenisi eklenecekse kullanıcı onaylamalı. Site çalışırken hedef siteye istek atılmaz (scraping yasak).
- json-server kullanılmaz. API `server-api/index.ts` içindeki Express uygulamasıdır.

## Commit

- Küçük ve anlamlı commit'ler, Türkçe mesaj.
- Yapay zekanın yazdığı commit'lerde `Co-Authored-By` satırı bulunur. Yapay zeka kullanımı gizlenmez, `AI-LOG.md` güncel tutulur.
