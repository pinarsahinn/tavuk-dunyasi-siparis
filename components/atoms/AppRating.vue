<!-- ATOM: yıldız puanı. Kullanım: <AppRating :value="4.5" />
     Seçilebilir hali (yorum formunda): <AppRating v-model="puan" secilebilir /> -->
<script setup lang="ts">
const model = defineModel<number>({ default: 0 });
const props = withDefaults(defineProps<{ value?: number; secilebilir?: boolean; boyut?: number }>(),
  { secilebilir: false, boyut: 18 });

const gosterilen = computed(() => (props.secilebilir ? model.value : props.value ?? 0));
// Yıldızın ne kadarının dolu olacağı (%): 4.5 puanda 5. yıldız %50
const doluluk = (i: number) => Math.max(0, Math.min(1, gosterilen.value - (i - 1))) * 100;
</script>

<template>
  <span class="puan" :role="props.secilebilir ? 'radiogroup' : 'img'" :aria-label="`5 üzerinden ${gosterilen} puan`">
    <component
      :is="props.secilebilir ? 'button' : 'span'"
      v-for="i in 5" :key="i"
      :type="props.secilebilir ? 'button' : undefined"
      class="yildiz"
      :style="{ width: props.boyut + 'px', height: props.boyut + 'px' }"
      :aria-label="props.secilebilir ? `${i} yıldız` : undefined"
      @click="props.secilebilir && (model = i)"
    >
      <span class="dolu" :style="{ width: doluluk(i) + '%' }" />
    </component>
  </span>
</template>

<style scoped>
.puan { display: inline-flex; gap: 2px; vertical-align: middle; }
.yildiz {
  position: relative; display: inline-block; padding: 0; border: 0; background: var(--yildiz-bos);
  clip-path: polygon(50% 3%, 62% 36%, 97% 37%, 69% 58%, 79% 92%, 50% 72%, 21% 92%, 31% 58%, 3% 37%, 38% 36%);
}
button.yildiz { cursor: pointer; }
.dolu { position: absolute; inset: 0 auto 0 0; background: #ffb400; }
</style>
