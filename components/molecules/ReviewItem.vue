<!-- MOLECULE: tek bir ürün yorumu. Kullanım: <ReviewItem :yorum="y" /> -->
<script setup lang="ts">
import type { Review } from "~/types";
const props = withDefaults(defineProps<{ yorum: Review; urunAdiGoster?: boolean; silinebilir?: boolean }>(),
  { urunAdiGoster: false, silinebilir: false });
const emit = defineEmits<{ sil: [] }>();
const tarih = computed(() => new Date(props.yorum.createdAt).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }));
</script>

<template>
  <article class="yorum">
    <div class="ust">
      <AppRating :value="props.yorum.rating" :boyut="16" />
      <span class="kim">{{ props.yorum.userName }}</span>
      <time :datetime="props.yorum.createdAt">{{ tarih }}</time>
    </div>
    <NuxtLink v-if="props.urunAdiGoster" class="urun" :to="`/urun/${props.yorum.productSlug}`">{{ props.yorum.productName }}</NuxtLink>
    <p>{{ props.yorum.comment }}</p>
    <AppButton v-if="props.silinebilir" variant="metin" size="kucuk" @click="emit('sil')">Yorumu sil</AppButton>
  </article>
</template>

<style scoped>
.yorum { padding: 16px 0; border-bottom: 1px solid var(--cizgi); }
.ust { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-size: 13px; }
.kim { font-weight: 700; }
time { color: var(--yazi-soluk); }
.urun { display: inline-block; margin-top: 6px; color: var(--vurgu); font-weight: 600; }
p { margin: 8px 0 0; line-height: 1.5; }
</style>
