<!-- MOLECULE: ürün kartı (gerçek sitedeki gibi: büyük görsel, ad, açıklama, turuncu fiyat, "Sepete Ekle").
     Sağ üstte turuncu etiket ("yeni" / "popüler") sadece gerçek sitede etiketi olan ürünlerde çıkar.
     Favori ve hızlı bakış düğmeleri gerçek sitede yok; hocanın belgesi istediği için duruyorlar,
     ama sadece fare kartın üstüne gelince görünürler.
     Store'a dokunmaz: favori durumu prop ile gelir, tıklamalar emit ile bildirilir.
     Kullanım: <ProductCard :urun="u" :favori="fav.favoriMi(u.id)" @sepete-ekle="..." @favori="..." @hizli-bak="..." /> -->
<script setup lang="ts">
import type { Product } from "~/types";

const props = withDefaults(defineProps<{ urun: Product; favori?: boolean }>(), { favori: false });
const emit = defineEmits<{ "sepete-ekle": [urun: Product]; favori: [urun: Product]; "hizli-bak": [urun: Product] }>();

const etiketYazisi = computed(() => (props.urun.badge === "populer" ? "popüler" : props.urun.badge));
</script>

<template>
  <article class="kart">
    <div v-if="etiketYazisi" class="rozet">
      <img src="/img/rozet.svg" width="90" height="64" alt="">
      <span>{{ etiketYazisi }}</span>
    </div>
    <div class="ust-butonlar">
      <AppIconButton :etiket="props.favori ? 'Favorilerden çıkar' : 'Favorilere ekle'" :aktif="props.favori" @click="emit('favori', props.urun)">
        <AppIcon :name="props.favori ? 'kalp-dolu' : 'kalp'" :size="20" />
      </AppIconButton>
      <AppIconButton etiket="Hızlı bak" @click="emit('hizli-bak', props.urun)">
        <AppIcon name="goz" :size="20" />
      </AppIconButton>
    </div>
    <NuxtLink :to="`/urun/${props.urun.slug}`" class="ust">
      <AppImage :src="props.urun.images[0] ?? ''" :alt="props.urun.name" oran="392/238" />
      <h3 class="ad">{{ props.urun.name }}</h3>
      <p class="aciklama">{{ props.urun.description }}</p>
    </NuxtLink>
    <div class="alt">
      <ProductPrice :fiyat="props.urun.price" :eski-fiyat="props.urun.oldPrice" boyut="buyuk" />
      <AppButton class="sepete" @click="emit('sepete-ekle', props.urun)">Sepete Ekle <AppIcon name="arti" :size="22" /></AppButton>
    </div>
  </article>
</template>

<style scoped>
/* Ölçüler gerçek sitedeki karttan alındı: 16px iç boşluk, 16px köşe, hafif gölge */
.kart {
  position: relative; display: flex; flex-direction: column; gap: 16px;
  background: var(--kart); border-radius: 16px; padding: 16px; box-shadow: 1px 1px 7px #f1f1f1;
}
.ust { display: block; flex: 1; }
.ust :deep(.gorsel) { background: transparent; margin-bottom: 16px; }
.ust :deep(img) { object-fit: contain; }
.ad { font-size: 22px; line-height: 28px; color: var(--bordo); margin: 0 0 8px; }
.aciklama { color: var(--bordo); font-size: 16px; line-height: 24px; margin: 0; }
.alt { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.alt .sepete { height: 48px; padding: 0 20px; font-size: 18px; }

/* Turuncu etiket: kartın sağ kenarından 8px taşar (gerçek sitedeki kıvrım) */
.rozet { position: absolute; top: 16px; right: -8px; width: 90px; height: 64px; z-index: 2; pointer-events: none; }
.rozet img { display: block; }
.rozet span {
  position: absolute; top: 19px; left: 6px; right: 8px; text-align: center;
  color: #fff; font-family: Georgia, "Times New Roman", serif; font-style: italic; font-weight: 700; font-size: 19px; letter-spacing: 0.3px;
}

/* Favori ve hızlı bakış: sadece fare üstündeyken (veya klavyeyle odaklanınca) görünür */
.ust-butonlar {
  position: absolute; top: 24px; left: 24px; z-index: 2; display: flex; flex-direction: column; gap: 8px;
  opacity: 0; transition: opacity 0.15s;
}
.kart:hover .ust-butonlar, .kart:focus-within .ust-butonlar { opacity: 1; }
@media (hover: none) { .ust-butonlar { display: none; } }
</style>
