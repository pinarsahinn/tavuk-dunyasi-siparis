<!-- MOLECULE: arama kutusu + öneri listesi. Kendisi API'ye istek atmaz:
     önerileri "oneriler" prop'u ile alır, yazılanı v-model ile bildirir.
     Kullanım: <SearchBar v-model="aranan" :oneriler="liste" @ara="git" @sec="urunSayfasinaGit" /> -->
<script setup lang="ts">
const model = defineModel<string>({ default: "" });
const props = withDefaults(defineProps<{ oneriler?: { name: string; slug: string; price: number }[]; yukleniyor?: boolean }>(),
  { oneriler: () => [], yukleniyor: false });
const emit = defineEmits<{ ara: [metin: string]; sec: [slug: string] }>();

const odakli = ref(false);
const listeAcik = computed(() => odakli.value && model.value.trim().length >= 2);

function gonder() {
  if (model.value.trim()) emit("ara", model.value.trim());
  odakli.value = false;
}
// Listeye tıklayabilmek için odak kaybını biraz geciktiriyoruz
const odakKaybi = () => setTimeout(() => { odakli.value = false; }, 150);
</script>

<template>
  <form class="arama" role="search" @submit.prevent="gonder">
    <AppIcon name="ara" :size="18" class="ikon" />
    <label for="site-arama" class="gorunmez">Ürün ara</label>
    <input
      id="site-arama" v-model="model" type="search" autocomplete="off"
      placeholder="Yiyecek, içecek, tatlı arayın"
      @focus="odakli = true" @blur="odakKaybi"
    >
    <ul v-if="listeAcik" class="oneriler" role="listbox">
      <li v-if="props.yukleniyor" class="bilgi"><AppSpinner :size="18" /></li>
      <li v-else-if="props.oneriler.length === 0" class="bilgi">Sonuç bulunamadı</li>
      <li v-for="o in props.oneriler" v-else :key="o.slug" role="option">
        <button type="button" @mousedown.prevent="emit('sec', o.slug); odakli = false">
          <span>{{ o.name }}</span>
          <AppPrice :value="o.price" boyut="kucuk" />
        </button>
      </li>
      <li v-if="!props.yukleniyor && props.oneriler.length" class="tumu">
        <button type="submit">“{{ model }}” için tüm sonuçlar</button>
      </li>
    </ul>
  </form>
</template>

<style scoped>
.arama { position: relative; display: flex; align-items: center; width: 100%; }
.ikon { position: absolute; left: 14px; color: var(--bordo); pointer-events: none; }
input {
  width: 100%; height: 44px; padding: 0 16px 0 40px; border: 0; border-radius: 48px; background: var(--kart);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08); font: inherit; outline: none;
}
input:focus { box-shadow: 0 0 0 2px var(--bordo); }
.oneriler {
  position: absolute; top: calc(100% + 6px); left: 0; right: 0; z-index: 40; list-style: none; margin: 0; padding: 6px;
  background: #fff; border-radius: 14px; box-shadow: var(--golge); max-height: 360px; overflow: auto;
}
.oneriler button {
  width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 10px;
  padding: 10px 12px; border: 0; background: none; border-radius: 10px; text-align: left;
}
.oneriler button:hover { background: var(--bordo-acik); }
.bilgi { padding: 12px; color: var(--yazi-soluk); display: flex; justify-content: center; }
.tumu button { color: var(--bordo); font-weight: 600; justify-content: center; }
</style>
