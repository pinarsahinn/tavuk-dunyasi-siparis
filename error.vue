<!-- HATA SAYFASI: 404 (bulunamadı) ve diğer hatalar.
     Nuxt, createError(...) atılınca ya da olmayan bir adrese gidilince bunu gösterir. -->
<script setup lang="ts">
import type { NuxtError } from "#app";
const props = defineProps<{ error: NuxtError }>();
const bulunamadi = computed(() => props.error.statusCode === 404);
useSeoMeta({ title: () => (bulunamadi.value ? "Sayfa bulunamadı" : "Bir hata oluştu"), robots: "noindex" });
const anaSayfa = () => clearError({ redirect: "/" });
</script>

<template>
  <NuxtLayout>
    <div class="kapsayici hata">
      <span class="kod">{{ props.error.statusCode }}</span>
      <h1>{{ bulunamadi ? "Aradığın sayfa bulunamadı" : "Bir şeyler ters gitti" }}</h1>
      <p>{{ bulunamadi ? (props.error.message && props.error.message !== "Page Not Found" ? props.error.message + "." : "Adres yanlış yazılmış ya da sayfa kaldırılmış olabilir.") : "Lütfen biraz sonra tekrar dene." }}</p>
      <div class="butonlar">
        <AppButton @click="anaSayfa">Ana sayfaya dön</AppButton>
        <AppButton v-if="!bulunamadi" variant="cizgili" @click="clearError()">Tekrar dene</AppButton>
      </div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.hata { text-align: center; padding: 70px 16px; }
.kod { font-family: var(--font-baslik); font-size: 120px; font-weight: 800; color: var(--vurgu); line-height: 1; }
h1 { font-size: 34px; margin: 10px 0; }
p { color: var(--yazi-soluk); }
.butonlar { display: flex; gap: 10px; justify-content: center; margin-top: 20px; }
</style>
