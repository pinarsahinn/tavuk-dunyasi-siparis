<!-- ORGANISM: ana sayfadaki slider. 5 saniyede bir kendiliğinden kayar,
     altındaki numaralı butonlarla da geçilebilir (gerçek sitedeki gibi 1 2 3 ...). -->
<script setup lang="ts">
import type { Banner } from "~/types";
const props = defineProps<{ bannerlar: Banner[] }>();

const aktif = ref(0);
let zamanlayici: ReturnType<typeof setInterval> | undefined;
const sonraki = () => { aktif.value = (aktif.value + 1) % Math.max(1, props.bannerlar.length); };
const baslat = () => { clearInterval(zamanlayici); zamanlayici = setInterval(sonraki, 5000); };
const git = (i: number) => { aktif.value = i; baslat(); };

onMounted(baslat);
onBeforeUnmount(() => clearInterval(zamanlayici));
</script>

<template>
  <section class="slider" aria-roledescription="slider" aria-label="Kampanyalar">
    <div class="serit" :style="{ transform: `translateX(-${aktif * 100}%)` }">
      <NuxtLink v-for="(b, i) in props.bannerlar" :key="b.id" :to="b.link" class="slayt" :aria-hidden="i !== aktif" :tabindex="i === aktif ? 0 : -1">
        <AppImage :src="b.image" :alt="`${b.title} - ${b.subtitle}`" oran="1920/775" :eager="i === 0" />
      </NuxtLink>
    </div>
    <ol class="noktalar">
      <li v-for="(b, i) in props.bannerlar" :key="b.id">
        <button type="button" :class="{ aktif: i === aktif }" :aria-label="`${i + 1}. slayt`" @click="git(i)">{{ i + 1 }}</button>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.slider { position: relative; overflow: hidden; border-radius: 24px; }
.serit { display: flex; transition: transform 0.6s ease; }
.slayt { flex: 0 0 100%; }
.noktalar { position: absolute; bottom: 14px; left: 50%; transform: translateX(-50%); display: flex; gap: 6px; list-style: none; margin: 0; padding: 0; }
.noktalar button {
  width: 30px; height: 30px; border-radius: 50%; border: 0; background: rgba(255, 255, 255, 0.75);
  color: var(--bordo); font-weight: 700; font-size: 13px;
}
.noktalar button.aktif { background: var(--bordo); color: #fff; }
@media (max-width: 640px) { .slider { border-radius: 14px; } .noktalar button { width: 24px; height: 24px; font-size: 11px; } }
</style>
