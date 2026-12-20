<!-- MOLECULE: açılır pencere çerçevesi (karartılmış arka plan + kutu + kapat butonu).
     İçerik slot ile gelir. Esc tuşu ve arka plana tıklamak kapatır.
     Kullanım: <ModalShell :acik="x" baslik="Giriş Yap" @kapat="x = false">...</ModalShell> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ acik: boolean; baslik: string; genis?: boolean }>(), { genis: false });
const emit = defineEmits<{ kapat: [] }>();

const tus = (e: KeyboardEvent) => { if (e.key === "Escape" && props.acik) emit("kapat"); };
onMounted(() => window.addEventListener("keydown", tus));
onBeforeUnmount(() => window.removeEventListener("keydown", tus));
// Pencere açıkken arkadaki sayfa kaymasın
watch(() => props.acik, acik => { document.body.style.overflow = acik ? "hidden" : ""; });
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="props.acik" class="arka" @click.self="emit('kapat')">
        <div class="kutu" :class="{ genis: props.genis }" role="dialog" aria-modal="true" :aria-label="props.baslik">
          <header>
            <h2>{{ props.baslik }}</h2>
            <AppIconButton etiket="Kapat" sade @click="emit('kapat')"><AppIcon name="kapat" /></AppIconButton>
          </header>
          <div class="icerik"><slot /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.arka { position: fixed; inset: 0; z-index: 100; background: rgba(20, 10, 15, 0.55); display: grid; place-items: center; padding: 16px; }
.kutu { width: 100%; max-width: 460px; max-height: calc(100vh - 32px); overflow: auto; background: #fff; border-radius: 20px; }
.genis { max-width: 860px; }
header { display: flex; align-items: center; justify-content: space-between; padding: 16px 16px 0 24px; }
h2 { font-size: 24px; }
.icerik { padding: 12px 24px 24px; }
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s; }
.modal-enter-active .kutu, .modal-leave-active .kutu { transition: transform 0.2s; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.modal-enter-from .kutu, .modal-leave-to .kutu { transform: translateY(16px) scale(0.98); }
</style>
