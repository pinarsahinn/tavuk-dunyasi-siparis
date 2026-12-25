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
/* Ölçüler gerçek sitenin kart kurallarından birebir alındı:
   500px yükseklik, 16px iç boşluk, 16px köşe, resim 392×238. */
.kart {
  position: relative; display: flex; flex-direction: column; justify-content: space-between;
  height: 500px; background: var(--kart); border-radius: 16px; padding: 16px; box-shadow: 1px 1px 7px var(--kart-golge);
  transition: transform 0.2s;
}
.kart:hover { transform: scale(1.02); }
.ust { display: block; flex: 1; overflow: hidden; }
.ust :deep(.gorsel) { width: 392px; max-width: 100%; height: 238px; background: transparent; margin-bottom: 16px; }
.ust :deep(img) { object-fit: cover; transition: transform 0.2s; }
.kart:hover .ust :deep(img) { transform: scale(1.06); }
.ad { position: relative; z-index: 1; background: var(--kart); font-size: 20px; line-height: 28px; color: var(--vurgu); margin: 0 0 8px; }
.aciklama { color: var(--vurgu); font-size: 16px; line-height: 24px; margin: 0; }
.alt { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.alt .sepete { height: 48px; padding: 0 20px; font-size: 18px; }

/* Turuncu etiket: gerçek sitede kartın kenarında kesilir, dışarı taşmaz */
.rozet { position: absolute; top: 16px; right: 0; width: 82px; height: 64px; overflow: hidden; z-index: 2; pointer-events: none; }
.rozet img { display: block; width: 90px; max-width: none; }
.rozet span {
  position: absolute; top: 19px; left: 6px; right: 0; text-align: center;
  color: #fff; font-family: var(--font-el-yazisi); font-weight: 400; font-size: 20px;
}

/* Favori ve hızlı bakış: sadece fare üstündeyken (veya klavyeyle odaklanınca) görünür */
.ust-butonlar {
  position: absolute; top: 24px; left: 24px; z-index: 2; display: flex; flex-direction: column; gap: 8px;
  opacity: 0; transition: opacity 0.15s;
}
.kart:hover .ust-butonlar, .kart:focus-within .ust-butonlar { opacity: 1; }
@media (hover: none) { .ust-butonlar { display: none; } }

/* Ekran daraldıkça (gerçek sitedeki kırılımlar): 1400px → en fazla 400px, 1300px → satıra 2 kart, 700px → tek kart */
@media (max-width: 1400px) { .kart { width: 100%; max-width: 400px; } }
@media (max-width: 1300px) {
  .kart { max-width: 45%; }
  .ust :deep(.gorsel) { width: 100%; height: 224px; }
  .ad { font-size: 18px; line-height: 26px; }
}
@media (max-width: 700px) {
  .kart { height: auto; min-height: 400px; max-width: 100%; }
  .ust :deep(.gorsel) { height: auto; aspect-ratio: 392 / 238 !important; }
}
</style>
