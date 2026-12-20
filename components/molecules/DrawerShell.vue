<!-- MOLECULE: kenardan kayan çekmece çerçevesi (mini sepet, mobil menü, filtre).
     Kullanım: <DrawerShell :acik="x" baslik="Sepetim" taraf="sag" @kapat="...">...<template #alt>...</template></DrawerShell> -->
<script setup lang="ts">
const props = withDefaults(defineProps<{ acik: boolean; baslik: string; taraf?: "sag" | "sol" }>(), { taraf: "sag" });
const emit = defineEmits<{ kapat: [] }>();

const tus = (e: KeyboardEvent) => { if (e.key === "Escape" && props.acik) emit("kapat"); };
onMounted(() => window.addEventListener("keydown", tus));
onBeforeUnmount(() => window.removeEventListener("keydown", tus));
watch(() => props.acik, acik => { document.body.style.overflow = acik ? "hidden" : ""; });
</script>

<template>
  <Teleport to="body">
    <Transition :name="'cekmece-' + props.taraf">
      <div v-if="props.acik" class="arka" @click.self="emit('kapat')">
        <aside class="cekmece" :class="props.taraf" role="dialog" aria-modal="true" :aria-label="props.baslik">
          <header>
            <h2>{{ props.baslik }}</h2>
            <AppIconButton etiket="Kapat" sade @click="emit('kapat')"><AppIcon name="kapat" /></AppIconButton>
          </header>
          <div class="icerik"><slot /></div>
          <footer v-if="$slots.alt"><slot name="alt" /></footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.arka { position: fixed; inset: 0; z-index: 90; background: rgba(20, 10, 15, 0.5); }
.cekmece { position: absolute; top: 0; bottom: 0; width: min(420px, 92vw); background: #fff; display: flex; flex-direction: column; }
.sag { right: 0; }
.sol { left: 0; }
header { display: flex; align-items: center; justify-content: space-between; padding: 14px 14px 10px 22px; border-bottom: 1px solid var(--cizgi); }
h2 { font-size: 23px; }
.icerik { flex: 1; overflow: auto; padding: 0 22px; }
footer { padding: 16px 22px 22px; border-top: 1px solid var(--cizgi); }
.cekmece-sag-enter-active, .cekmece-sag-leave-active, .cekmece-sol-enter-active, .cekmece-sol-leave-active { transition: opacity 0.25s; }
.cekmece-sag-enter-active .cekmece, .cekmece-sag-leave-active .cekmece, .cekmece-sol-enter-active .cekmece, .cekmece-sol-leave-active .cekmece { transition: transform 0.25s ease; }
.cekmece-sag-enter-from, .cekmece-sag-leave-to, .cekmece-sol-enter-from, .cekmece-sol-leave-to { opacity: 0; }
.cekmece-sag-enter-from .cekmece, .cekmece-sag-leave-to .cekmece { transform: translateX(100%); }
.cekmece-sol-enter-from .cekmece, .cekmece-sol-leave-to .cekmece { transform: translateX(-100%); }
</style>
