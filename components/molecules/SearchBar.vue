<!-- MOLECULE: arama kutusu + sonuç listesi (gerçek sitedeki gibi).
     Kutuya tıklayınca sola doğru genişler; altında resimli, açıklamalı büyük bir liste açılır.
     Kendisi API'ye istek atmaz: sonuçları "oneriler" prop'u ile alır, yazılanı v-model ile bildirir.
     Kullanım: <SearchBar v-model="aranan" :oneriler="liste" @ara="git" @sec="urunSayfasinaGit" /> -->
<script setup lang="ts">
import type { SearchSuggestion } from "~/types";

const model = defineModel<string>({ default: "" });
const props = withDefaults(defineProps<{ oneriler?: SearchSuggestion[]; yukleniyor?: boolean }>(),
  { oneriler: () => [], yukleniyor: false });
const emit = defineEmits<{ ara: [metin: string]; sec: [slug: string] }>();

const acik = ref(false);
const listeAcik = computed(() => acik.value && model.value.trim().length >= 1);

function gonder() {
  if (model.value.trim()) emit("ara", model.value.trim());
  acik.value = false;
}
function kapat() {
  model.value = "";
  acik.value = false;
  (document.activeElement as HTMLElement | null)?.blur();
}
function sec(slug: string) {
  emit("sec", slug);
  acik.value = false;
}
// Listeye tıklayabilmek için odak kaybını biraz geciktiriyoruz
const odakKaybi = () => setTimeout(() => { acik.value = false; }, 150);
</script>

<template>
  <form class="arama" :class="{ genis: acik, liste: listeAcik }" role="search" @submit.prevent="gonder">
    <AppIcon name="ara" :size="20" class="ikon" />
    <label for="site-arama" class="gorunmez">Ürün ara</label>
    <input
      id="site-arama" v-model="model" type="search" autocomplete="off"
      placeholder="Yiyecek, içecek, tatlı arayın"
      @focus="acik = true" @blur="odakKaybi"
    >
    <button v-if="acik" type="button" class="kapat" aria-label="Aramayı kapat" @mousedown.prevent="kapat">
      <AppIcon name="kapat" :size="20" />
    </button>
    <ul v-if="listeAcik" class="sonuclar" role="listbox">
      <li v-if="props.yukleniyor && props.oneriler.length === 0" class="bilgi"><AppSpinner :size="22" /></li>
      <li v-else-if="props.oneriler.length === 0" class="bilgi">Sonuç bulunamadı</li>
      <li v-for="o in props.oneriler" :key="o.slug" role="option">
        <button type="button" class="satir" @mousedown.prevent="sec(o.slug)">
          <img :src="o.image" :alt="o.name" width="130" height="82" loading="lazy">
          <span class="yazi">
            <strong>{{ o.name }}</strong>
            <span>{{ o.description }}</span>
          </span>
        </button>
      </li>
    </ul>
  </form>
</template>

<style scoped>
/* Kapalıyken: 250×44 beyaz, yuvarlak kutu (gerçek sitedeki ölçü) */
.arama { position: relative; width: 250px; max-width: 100%; height: 44px; background: var(--yuzey); border-radius: 40px; display: flex; align-items: center; padding: 0 16px 0 10px; }
.ikon { color: var(--koyu-kirmizi); flex-shrink: 0; }
input { flex: 1; min-width: 0; height: 100%; border: 0; background: transparent; padding-left: 6px; font: inherit; font-size: 14px; outline: none; }
input::-webkit-search-cancel-button { display: none; }
.kapat { border: 0; background: none; padding: 4px; display: grid; place-items: center; color: var(--yazi); }

/* Açıkken: kutuyu saran alan (SiteHeader) logoya kadar genişler, kutu da onu doldurur */
/* Gerçek sitede açık kutunun sadece üst köşeleri yuvarlak, altı düz */
.genis { width: 100%; z-index: 60; border-radius: 22px 22px 0 0; padding: 4px 16px; }

.sonuclar {
  position: absolute; top: 100%; left: 0; right: 0; list-style: none; margin: 0; padding: 0;
  background: var(--yuzey); border-radius: 0 0 22px 22px; max-height: 600px; overflow: auto;
  box-shadow: 0 8px 8px -5px var(--liste-golge);
}
.satir {
  width: 100%; display: flex; align-items: center; gap: 16px; padding: 16px 40px; text-align: left;
  border: 0; border-top: 1px solid var(--cizgi-gri); background: none;
}
.satir:hover { background: var(--ustune); }
.satir img { width: 130px; height: 82px; object-fit: contain; flex-shrink: 0; }
.yazi { display: grid; gap: 4px; color: var(--vurgu); }
.yazi strong { font-family: var(--font-baslik); font-weight: 700; font-size: 20px; line-height: 26px; }
.yazi span { font-size: 16px; line-height: 24px; }
.bilgi { padding: 20px; color: var(--yazi-soluk); display: flex; justify-content: center; border-top: 1px solid var(--cizgi-gri); }

/* Telefonda kapalıyken sadece 32px yuvarlak arama ikonu görünür (gerçek sitedeki gibi).
   Görünmez yazı kutusu ikonun üstünü kaplar; dokununca kutu açılır. */
@media (max-width: 1000px) { .genis { height: 48px; } }
@media (max-width: 700px) {
  .arama:not(.genis) { width: 32px; height: 32px; padding: 0; justify-content: center; }
  .arama:not(.genis) .ikon { width: 14px; height: 14px; }
  .arama:not(.genis) input { position: absolute; inset: 0; opacity: 0; padding: 0; }
}
@media (max-width: 640px) {
  .satir { padding: 12px 16px; }
  .satir img { width: 90px; height: 57px; }
  .yazi strong { font-size: 17px; line-height: 22px; }
  .yazi span { font-size: 14px; line-height: 20px; }
}
</style>
