<!-- ORGANISM: ekranın sağ altındaki bildirimler (ui store'daki toasts listesi). -->
<script setup lang="ts">
const ui = useUiStore();
</script>

<template>
  <div class="bildirimler" aria-live="polite">
    <TransitionGroup name="toast">
      <ToastItem v-for="t in ui.toasts" :key="t.id" :toast="t" @kapat="ui.toastKapat(t.id)" />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.bildirimler { position: fixed; right: 20px; bottom: 20px; z-index: 200; display: flex; flex-direction: column; gap: 10px; align-items: flex-end; }
.toast-enter-active, .toast-leave-active { transition: all 0.25s; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateX(30px); }
@media (max-width: 640px) { .bildirimler { left: 14px; right: 14px; bottom: 14px; align-items: stretch; } }
</style>
