<!-- MOLECULE: tek bildirim kutusu. Kullanım: <ToastItem :toast="t" @kapat="..." /> -->
<script setup lang="ts">
import type { Toast } from "~/types";
const props = defineProps<{ toast: Toast }>();
const emit = defineEmits<{ kapat: [] }>();
</script>

<template>
  <div class="bildirim" :class="props.toast.type" role="status">
    <AppIcon :name="props.toast.type === 'hata' ? 'kapat' : props.toast.type === 'bilgi' ? 'kullanici' : 'onay'" :size="18" />
    <span>{{ props.toast.message }}</span>
    <button type="button" aria-label="Bildirimi kapat" @click="emit('kapat')"><AppIcon name="kapat" :size="16" /></button>
  </div>
</template>

<style scoped>
.bildirim {
  display: flex; align-items: center; gap: 10px; min-width: 260px; max-width: 360px; padding: 12px 14px;
  border-radius: 12px; color: #fff; box-shadow: var(--golge); font-size: 14px;
}
.basarili { background: var(--yesil); }
.hata { background: var(--kirmizi); }
.bilgi { background: var(--bordo); }
span { flex: 1; }
button { border: 0; background: none; color: inherit; opacity: 0.8; padding: 2px; }
</style>
