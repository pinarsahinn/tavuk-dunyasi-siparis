<!-- MOLECULE: ürün kartı (sitedeki gibi: görsel, ad, açıklama, turuncu fiyat, "Sepete Ekle").
     Store'a dokunmaz: favori durumu prop ile gelir, tıklamalar emit ile bildirilir.
     Kullanım: <ProductCard :urun="u" :favori="fav.favoriMi(u.id)" @sepete-ekle="..." @favori="..." @hizli-bak="..." /> -->
<script setup lang="ts">
import type { Product } from "~/types";

const props = withDefaults(defineProps<{ urun: Product; favori?: boolean }>(), { favori: false });
const emit = defineEmits<{ "sepete-ekle": [urun: Product]; favori: [urun: Product]; "hizli-bak": [urun: Product] }>();
</script>

<template>
  <article class="kart">
    <NuxtLink :to="`/urun/${props.urun.slug}`" class="gorsel-link" :aria-label="props.urun.name">
      <AppImage :src="props.urun.images[0] ?? ''" :alt="props.urun.name" />
      <div class="etiketler">
        <AppTag v-if="props.urun.isNew" tur="yeni">yeni</AppTag>
        <AppTag v-if="props.urun.oldPrice" tur="indirim">indirim</AppTag>
      </div>
    </NuxtLink>
    <div class="ust-butonlar">
      <AppIconButton :etiket="props.favori ? 'Favorilerden çıkar' : 'Favorilere ekle'" :aktif="props.favori" @click="emit('favori', props.urun)">
        <AppIcon :name="props.favori ? 'kalp-dolu' : 'kalp'" :size="20" />
      </AppIconButton>
      <AppIconButton etiket="Hızlı bak" @click="emit('hizli-bak', props.urun)">
        <AppIcon name="goz" :size="20" />
      </AppIconButton>
    </div>
    <div class="govde">
      <NuxtLink :to="`/urun/${props.urun.slug}`"><h3 class="ad">{{ props.urun.name }}</h3></NuxtLink>
      <p class="aciklama">{{ props.urun.description }}</p>
      <div class="puan"><AppRating :value="props.urun.rating" :boyut="14" /> <span>({{ props.urun.reviewCount }})</span></div>
    </div>
    <div class="alt">
      <ProductPrice :fiyat="props.urun.price" :eski-fiyat="props.urun.oldPrice" />
      <AppButton size="kucuk" @click="emit('sepete-ekle', props.urun)">Sepete Ekle <AppIcon name="arti" :size="18" /></AppButton>
    </div>
  </article>
</template>

<style scoped>
.kart {
  position: relative; display: flex; flex-direction: column; background: var(--kart); border-radius: var(--yaricap);
  overflow: hidden; transition: box-shadow 0.2s, transform 0.2s;
}
.kart:hover { box-shadow: var(--golge); transform: translateY(-2px); }
.gorsel-link { position: relative; display: block; }
.etiketler { position: absolute; top: 12px; left: 12px; display: flex; gap: 6px; }
.ust-butonlar { position: absolute; top: 12px; right: 12px; display: flex; flex-direction: column; gap: 8px; }
.govde { padding: 16px 18px 0; flex: 1; }
.ad { font-size: 21px; line-height: 1.2; }
.aciklama { color: var(--bordo); font-size: 13.5px; margin: 6px 0 8px; line-height: 1.4; }
.puan { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--yazi-soluk); }
.alt { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px; padding: 14px 18px 18px; }
</style>
