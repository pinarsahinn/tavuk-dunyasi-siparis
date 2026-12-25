<!-- SAYFA: Siparişlerim (/hesabim/siparislerim)  ·  Render: CSR -->
<script setup lang="ts">
import type { OrderStatus } from "~/types";
useSayfaSeo("Siparişlerim", "Geçmiş siparişlerin");
const hesap = useAccountStore();
const yukleniyor = ref(true);
const hata = ref(false);

async function yukle() {
  yukleniyor.value = true; hata.value = false;
  try { await hesap.siparisleriYukle(); } catch { hata.value = true; } finally { yukleniyor.value = false; }
}
onMounted(yukle);

const DURUM: Record<OrderStatus, string> = { alindi: "Alındı", hazirlaniyor: "Hazırlanıyor", yolda: "Yolda", "teslim-edildi": "Teslim edildi", iptal: "İptal" };
const tarih = (t: string) => new Date(t).toLocaleString("tr-TR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
</script>

<template>
  <div>
    <h1>Siparişlerim</h1>
    <div v-if="yukleniyor" class="liste"><AppSkeleton v-for="i in 3" :key="i" :height="86" :radius="14" /></div>
    <ErrorState v-else-if="hata" mesaj="Siparişler yüklenemedi." @tekrar="yukle" />
    <EmptyState v-else-if="hesap.siparisler.length === 0" ikon="sepet" baslik="Henüz siparişin yok" aciklama="İlk siparişini vermek için menülere göz at.">
      <AppButton to="/">Alışverişe başla</AppButton>
    </EmptyState>
    <ul v-else class="liste">
      <li v-for="s in hesap.siparisler" :key="s.id">
        <NuxtLink :to="`/hesabim/siparislerim/${s.id}`" class="siparis">
          <div>
            <strong>#{{ s.id.slice(0, 8).toUpperCase() }}</strong>
            <span class="tarih">{{ tarih(s.createdAt) }}</span>
            <span class="urunler">{{ s.items.map(i => i.name).join(", ") }}</span>
          </div>
          <div class="sag">
            <AppTag :tur="s.status === 'iptal' ? 'indirim' : 'yeni'">{{ DURUM[s.status] }}</AppTag>
            <AppPrice :value="s.total" boyut="kucuk" />
          </div>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.liste { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
.siparis { display: flex; justify-content: space-between; gap: 14px; padding: 16px 18px; background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 14px; }
.siparis:hover { border-color: var(--vurgu); }
.siparis > div:first-child { display: grid; gap: 4px; min-width: 0; }
.tarih { font-size: 13px; color: var(--yazi-soluk); }
.urunler { font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sag { display: grid; justify-items: end; gap: 8px; flex-shrink: 0; }
</style>
