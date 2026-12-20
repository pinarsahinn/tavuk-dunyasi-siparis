<!-- ATOM: ayırıcı çizgi, istenirse ortasında yazı. Kullanım: <AppDivider>veya</AppDivider> -->
<template>
  <div class="ayirici" role="separator">
    <span v-if="$slots.default"><slot /></span>
  </div>
</template>

<style scoped>
.ayirici { display: flex; align-items: center; gap: 12px; color: var(--yazi-soluk); font-size: 13px; margin: 18px 0; }
.ayirici::before, .ayirici::after { content: ""; flex: 1; height: 1px; background: var(--cizgi); }
</style>
