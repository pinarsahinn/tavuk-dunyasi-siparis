<!-- MOLECULE: form alanı = başlık (AppLabel) + giriş kutusu (slot) + hata mesajı.
     Kullanım:
     <FormField etiket="E-posta" alan-id="eposta" :hata="hatalar.email" zorunlu>
       <AppInput id="eposta" v-model="form.email" :hata="!!hatalar.email" />
     </FormField> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ etiket: string; alanId?: string; hata?: string; ipucu?: string; zorunlu?: boolean }>(),
  { zorunlu: false });
</script>

<template>
  <div class="alan">
    <AppLabel :for="props.alanId" :zorunlu="props.zorunlu">{{ props.etiket }}</AppLabel>
    <slot />
    <p v-if="props.hata" class="hata" role="alert">{{ props.hata }}</p>
    <p v-else-if="props.ipucu" class="ipucu">{{ props.ipucu }}</p>
  </div>
</template>

<style scoped>
.alan { margin-bottom: 16px; }
.hata { color: var(--kirmizi); font-size: 13px; margin: 6px 0 0; }
.ipucu { color: var(--yazi-soluk); font-size: 12px; margin: 6px 0 0; }
</style>
