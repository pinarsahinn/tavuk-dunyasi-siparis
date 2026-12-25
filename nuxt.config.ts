// =========================================================
// NUXT AYAR DOSYASI
// ---------------------------------------------------------
// Projenin ana ayarları burada:
//   - modules:      Pinia'yı (ortak durum/store) Nuxt'a ekler
//   - components:   components/ altındaki her .vue dosyası import
//                   yazmadan kullanılabilir (dosya adı = etiket adı)
//   - runtimeConfig: API adresi ve Firebase bilgileri .env'den okunur
//   - routeRules:   HANGİ SAYFA NASIL OLUŞTURULACAK (SSR / SSG / CSR)
// =========================================================

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  modules: ["@pinia/nuxt"],

  // TypeScript sıkı modda: "any" ve tip hataları yakalanır
  typescript: { strict: true },

  // components/atoms, molecules, organisms klasörlerinin hepsi taranır.
  // pathPrefix: false → <AtomsAppButton> yerine kısaca <AppButton> yazarız.
  components: [{ path: "~/components", pathPrefix: false }],

  css: ["~/assets/css/main.css"],

  app: {
    head: {
      htmlAttrs: { lang: "tr" },
      titleTemplate: "%s | Tavuk Dünyası Online Sipariş",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#96004B" }
      ],
      link: [{ rel: "icon", href: "/favicon.ico" }, { rel: "apple-touch-icon", href: "/favicon-192.png" }],
      // Karanlık tema seçiliyse sayfa çizilmeden önce uygulanır (açılışta beyaz ekran parlamasın)
      script: [{ innerHTML: `try{if(localStorage.getItem("td:tema")==="karanlik")document.documentElement.dataset.tema="karanlik"}catch(e){}` }]
    },
    // Sayfa geçişlerinde kısa bir solma efekti (assets/css/main.css)
    pageTransition: { name: "sayfa", mode: "out-in" }
  },

  // .env dosyasındaki NUXT_PUBLIC_... değerleri buraya otomatik yazılır
  runtimeConfig: {
    public: {
      apiBase: "http://localhost:3001/api",
      firebaseApiKey: "",
      firebaseAuthDomain: "",
      firebaseProjectId: "",
      firebaseStorageBucket: "",
      firebaseMessagingSenderId: "",
      firebaseAppId: ""
    }
  },

  // ---------------------------------------------------------
  // RENDER MODLARI (gerekçeler README.md'de)
  //   SSR  → sunucuda her istekte HTML üretilir (SEO, hızlı ilk açılış)
  //   SSG  → build sırasında bir kere HTML üretilir (prerender)
  //   CSR  → HTML tarayıcıda üretilir (ssr: false), kişiye özel sayfalar
  // ---------------------------------------------------------
  routeRules: {
    // SSR (6)
    "/": { ssr: true },
    "/kategori/**": { ssr: true },
    "/urun/**": { ssr: true },
    "/arama": { ssr: true },
    "/marka/**": { ssr: true },
    "/kampanyalar": { ssr: true },
    "/kampanyalar/**": { ssr: true },
    "/subeler": { ssr: true },

    // SSG / statik HTML (6)
    "/hakkimizda": { prerender: true },
    "/sss": { prerender: true },
    "/iletisim": { prerender: true },
    "/gizlilik-politikasi": { prerender: true },
    "/iade-ve-degisim": { prerender: true },
    "/kullanim-kosullari": { prerender: true },

    // CSR (kişiye özel, giriş gerektirebilir)
    "/sepet": { ssr: false },
    "/odeme/**": { ssr: false },
    "/siparis-onay/**": { ssr: false },
    "/hesabim/**": { ssr: false },
    "/uye-girisi": { ssr: false },
    "/kayit-ol": { ssr: false },
    "/sifremi-unuttum": { ssr: false }
  }
});
