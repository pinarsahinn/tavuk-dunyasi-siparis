<!-- ORGANISM: ürün kartları ızgarası. Yükleniyor / hata / boş durumlarını da gösterir.
     Sepete ekleme, favori ve hızlı bakış işlerini store'lar üzerinden yapar.
     Kullanım: <ProductGrid :urunler="liste" :yukleniyor="pending" :hata="error ? 'mesaj' : ''" @tekrar="refresh" /> -->
<script setup lang="ts">
import type { Product } from "~/types";
import type { IconName } from "../atoms/AppIcon.vue";

const props = withDefaults(defineProps<{
  urunler: Product[];
  yukleniyor?: boolean;
  hata?: string;
  iskeletSayisi?: number;
  bosBaslik?: string;
  bosAciklama?: string;
  bosIkon?: IconName;
}>(), { bosIkon: "ara", yukleniyor: false, hata: "", iskeletSayisi: 6, bosBaslik: "Ürün bulunamadı", bosAciklama: "Farklı bir arama ya da filtre deneyin." });
const emit = defineEmits<{ tekrar: [] }>();

const favoriler = useFavoritesStore();
const ui = useUiStore();
const { sepeteEkle } = useCart();

// Favoriler sadece tarayıcıda bilinir. Sunucudaki HTML ile ilk çizim aynı olsun diye
// (hidrasyon uyuşmazlığı olmasın) kalpleri sayfa yüklendikten SONRA dolduruyoruz.
const tarayicida = ref(false);
onMounted(() => { tarayicida.value = true; });
</script>

<template>
  <ErrorState v-if="props.hata" :mesaj="props.hata" @tekrar="emit('tekrar')" />
  <div v-else-if="props.yukleniyor" class="urun-izgarasi" aria-busy="true">
    <div v-for="i in props.iskeletSayisi" :key="i" class="iskelet-kart">
      <AppSkeleton :height="200" :radius="0" />
      <div class="ic"><AppSkeleton width="70%" :height="22" /><AppSkeleton :height="14" /><AppSkeleton width="40%" :height="32" /></div>
    </div>
  </div>
  <EmptyState v-else-if="props.urunler.length === 0" :ikon="props.bosIkon" :baslik="props.bosBaslik" :aciklama="props.bosAciklama" />
  <div v-else class="urun-izgarasi">
    <ProductCard
      v-for="u in props.urunler" :key="u.id" :urun="u"
      :favori="tarayicida && favoriler.favoriMi(u.id)"
      @sepete-ekle="sepeteEkle(u)"
      @favori="favoriler.degistir(u.id)"
      @hizli-bak="ui.hizliBak(u)"
    />
  </div>
</template>

<style scoped>
.iskelet-kart { width: 424px; max-width: 45%; height: 500px; background: var(--kart); border-radius: 16px; overflow: hidden; }
@media (max-width: 700px) { .iskelet-kart { max-width: 100%; height: 400px; } }
.ic { padding: 16px; display: grid; gap: 10px; }
</style>
