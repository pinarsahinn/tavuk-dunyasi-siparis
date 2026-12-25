<!-- ATOM: ikon. Kullanım: <AppIcon name="sepet" :size="20" /> -->
<script setup lang="ts">
export type IconName =
  | "ara" | "sepet" | "kalp" | "kalp-dolu" | "kullanici" | "menu" | "kapat" | "arti" | "eksi"
  | "sag" | "sol" | "asagi" | "yildiz" | "cop" | "konum" | "onay" | "filtre" | "goz" | "telefon" | "cikis" | "ay";

const props = withDefaults(defineProps<{ name: IconName; size?: number }>(), { size: 20 });

// Her ikonun çizimi (24x24 alanda SVG yolu)
const YOLLAR: Record<IconName, string> = {
  ara: "M10.5 3a7.5 7.5 0 1 0 4.7 13.3l4.3 4.3 1.4-1.4-4.3-4.3A7.5 7.5 0 0 0 10.5 3zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z",
  sepet: "M3 4h2l2.4 10.2A2 2 0 0 0 9.4 16H18a2 2 0 0 0 1.9-1.4L22 8H6.6L6 5.5A2 2 0 0 0 4 4H3zm6.5 14a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z",
  kalp: "M12 20.5l-1.3-1.2C5.8 14.9 3 12.3 3 9a4.6 4.6 0 0 1 4.7-4.7c1.6 0 3.2.8 4.3 2 1.1-1.2 2.7-2 4.3-2A4.6 4.6 0 0 1 21 9c0 3.3-2.8 5.9-7.7 10.3L12 20.5zm0-2.7c4.4-4 7-6.4 7-8.8A2.6 2.6 0 0 0 16.3 6.3c-1.2 0-2.4.8-2.8 1.8h-3c-.4-1-1.6-1.8-2.8-1.8A2.6 2.6 0 0 0 5 9c0 2.4 2.6 4.8 7 8.8z",
  "kalp-dolu": "M12 20.5l-1.3-1.2C5.8 14.9 3 12.3 3 9a4.6 4.6 0 0 1 4.7-4.7c1.6 0 3.2.8 4.3 2 1.1-1.2 2.7-2 4.3-2A4.6 4.6 0 0 1 21 9c0 3.3-2.8 5.9-7.7 10.3L12 20.5z",
  kullanici: "M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0-2a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm-8 11c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5h-2c0-2.6-2.6-4.5-6-4.5S6 18.4 6 21H4z",
  // Gerçek sitedeki gibi kalın ve uçları yuvarlak üç çizgi
  menu: "M5 5.5h14a1.5 1.5 0 0 1 0 3H5a1.5 1.5 0 0 1 0-3zM5 10.5h14a1.5 1.5 0 0 1 0 3H5a1.5 1.5 0 0 1 0-3zM5 15.5h14a1.5 1.5 0 0 1 0 3H5a1.5 1.5 0 0 1 0-3z",
  kapat: "M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6L19 6.4 17.6 5 12 10.6 6.4 5z",
  arti: "M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5z",
  eksi: "M5 11h14v2H5z",
  sag: "M9.4 6 8 7.4l4.6 4.6L8 16.6 9.4 18l6-6-6-6z",
  sol: "M14.6 6 16 7.4 11.4 12l4.6 4.6-1.4 1.4-6-6 6-6z",
  asagi: "M7.4 8.6 6 10l6 6 6-6-1.4-1.4-4.6 4.6-4.6-4.6z",
  yildiz: "M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8L12 3.5z",
  cop: "M9 3h6l1 2h4v2H4V5h4l1-2zm-3 6h12l-1 12H7L6 9zm4 2v8h1.5v-8H10zm3 0v8h1.5v-8H13z",
  konum: "M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z",
  onay: "M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z",
  filtre: "M3 5h18l-7 8v6l-4 2v-8L3 5z",
  goz: "M12 5c-5 0-9 4.5-10 7 1 2.5 5 7 10 7s9-4.5 10-7c-1-2.5-5-7-10-7zm0 11.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm0-2.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  telefon: "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z",
  cikis: "M10 3h9a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-9v-2h9V5h-9V3zm-.5 5 1.4 1.4L9.3 11H16v2H9.3l1.6 1.6L9.5 16 5.5 12l4-4z",
  ay: "M12 3a9 9 0 1 0 9 9c0-.5 0-.9-.1-1.4A5.5 5.5 0 0 1 13.4 3.1 9.6 9.6 0 0 0 12 3z"
};
</script>

<template>
  <svg :width="props.size" :height="props.size" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="ikon">
    <path :d="YOLLAR[props.name]" />
  </svg>
</template>

<style scoped>
.ikon { flex-shrink: 0; display: inline-block; vertical-align: middle; }
</style>
