<!-- MOLECULE: ödeme adımları göstergesi  ① Adres — ② Teslimat — ③ Ödeme
     Kullanım: <StepIndicator :adimlar="['Adres','Teslimat','Ödeme']" :aktif="1" /> -->
<script setup lang="ts">
const props = defineProps<{ adimlar: string[]; aktif: number }>();
</script>

<template>
  <ol class="adimlar">
    <li v-for="(a, i) in props.adimlar" :key="a" :class="{ bitti: i < props.aktif, aktif: i === props.aktif }" :aria-current="i === props.aktif ? 'step' : undefined">
      <span class="daire"><AppIcon v-if="i < props.aktif" name="onay" :size="16" /><template v-else>{{ i + 1 }}</template></span>
      <span class="ad">{{ a }}</span>
    </li>
  </ol>
</template>

<style scoped>
.adimlar { display: flex; list-style: none; margin: 0; padding: 0; gap: 8px; }
li { display: flex; align-items: center; gap: 8px; color: var(--yazi-soluk); font-weight: 600; font-size: 14px; }
li:not(:last-child)::after { content: ""; width: 40px; height: 2px; background: var(--cizgi); margin-left: 4px; }
.daire { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; border: 2px solid var(--cizgi); font-size: 13px; }
.aktif { color: var(--vurgu); }
.aktif .daire { border-color: var(--bordo); background: var(--bordo); color: #fff; }
.bitti .daire { border-color: var(--yesil); background: var(--yesil); color: #fff; }
.bitti { color: var(--yesil); }
@media (max-width: 640px) {
  .ad { display: none; }
  .aktif .ad { display: inline; }
  li:not(:last-child)::after { width: 18px; }
}
</style>
