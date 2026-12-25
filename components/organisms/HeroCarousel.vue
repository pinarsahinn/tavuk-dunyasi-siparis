<!-- ORGANISM: ana sayfadaki slider (gerçek sitedeki gibi ekranın kenarından kenarına).
     5 saniyede bir kendiliğinden kayar; iki yandaki oklarla ve alttaki noktalarla da geçilir. -->
<script setup lang="ts">
import type { Banner } from "~/types";
const props = defineProps<{ bannerlar: Banner[] }>();

const aktif = ref(0);
const adet = computed(() => Math.max(1, props.bannerlar.length));
let zamanlayici: ReturnType<typeof setInterval> | undefined;
const git = (i: number) => { aktif.value = (i + adet.value) % adet.value; baslat(); };
const baslat = () => { clearInterval(zamanlayici); zamanlayici = setInterval(() => { aktif.value = (aktif.value + 1) % adet.value; }, 5000); };

onMounted(baslat);
onBeforeUnmount(() => clearInterval(zamanlayici));
</script>

<template>
  <section class="slider" aria-roledescription="slider" aria-label="Kampanyalar">
    <div class="pencere">
      <div class="serit" :style="{ transform: `translateX(-${aktif * 100}%)` }">
        <NuxtLink v-for="(b, i) in props.bannerlar" :key="b.id" :to="b.link" class="slayt" :aria-hidden="i !== aktif" :tabindex="i === aktif ? 0 : -1">
          <AppImage :src="b.image" :telefon-src="b.mobileImage" :alt="`${b.title} - ${b.subtitle}`" oran="1920/775" :eager="i === 0" />
        </NuxtLink>
      </div>
      <button type="button" class="ok sol" aria-label="Önceki slayt" @click="git(aktif - 1)"><AppIcon name="sol" :size="64" /></button>
      <button type="button" class="ok sag" aria-label="Sonraki slayt" @click="git(aktif + 1)"><AppIcon name="sag" :size="64" /></button>
    </div>
    <ol class="noktalar">
      <li v-for="(b, i) in props.bannerlar" :key="b.id">
        <button type="button" :class="{ aktif: i === aktif }" :aria-label="`${i + 1}. slayt: ${b.title}`" @click="git(i)" />
      </li>
    </ol>
  </section>
</template>

<style scoped>
.slider { background: var(--kart); }
.pencere { position: relative; overflow: hidden; }
.serit { display: flex; transition: transform 0.6s ease; }
.slayt { flex: 0 0 100%; }
.slayt :deep(.gorsel) { border-radius: 0; }
.ok {
  position: absolute; top: 50%; transform: translateY(-50%); border: 0; background: none; color: #fff;
  filter: drop-shadow(0 1px 3px rgba(0, 0, 0, 0.35)); display: grid; place-items: center; padding: 0;
}
.ok.sol { left: 2.5%; }
.ok.sag { right: 2.5%; }
.noktalar { display: flex; justify-content: center; gap: 14px; list-style: none; margin: 0; padding: 4px 0 0; }
.noktalar button { width: 8px; height: 8px; border-radius: 50%; border: 0; padding: 0; background: var(--nokta); }
.noktalar button.aktif { background: var(--yazi); }
/* Telefonda gerçek sitedeki gibi uzun afiş (5/8): oklar yok, noktalar resmin üstünde */
@media (max-width: 700px) {
  .slider { position: relative; }
  .slayt :deep(.gorsel) { aspect-ratio: 5 / 8 !important; }
  .slayt :deep(img) { width: 100%; height: 100%; object-fit: cover; }
  .ok { display: none; }
  .noktalar { position: absolute; left: 0; right: 0; bottom: 20px; gap: 9px; padding: 0; }
}
</style>
