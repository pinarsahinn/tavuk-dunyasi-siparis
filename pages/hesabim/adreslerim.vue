<!-- SAYFA: Adreslerim (/hesabim/adreslerim)  ·  Render: CSR
     Adres ekleme/düzenleme adres penceresinde (AddressModal) yapılır. -->
<script setup lang="ts">
useSayfaSeo("Adreslerim", "Kayıtlı adreslerin");
const hesap = useAccountStore();
const ui = useUiStore();
const toast = useToast();
const yukleniyor = ref(true);
onMounted(async () => { await hesap.adresleriYukle(); yukleniyor.value = false; });

const yeni = () => { hesap.adresDuzenlenen = null; ui.modalAc("adres"); };
const duzenle = (id: string) => { hesap.adresDuzenlenen = hesap.adresler.find(a => a.id === id) ?? null; ui.modalAc("adres"); };
async function sil(id: string) {
  if (!confirm("Bu adres silinsin mi?")) return;
  await hesap.adresSil(id);
  toast.bilgi("Adres silindi.");
}
</script>

<template>
  <div>
    <div class="ust"><h1>Adreslerim</h1><AppButton size="kucuk" @click="yeni"><AppIcon name="arti" :size="18" /> Yeni adres</AppButton></div>
    <AppSpinner v-if="yukleniyor" />
    <EmptyState v-else-if="hesap.adresler.length === 0" ikon="konum" baslik="Kayıtlı adresin yok" aciklama="Sipariş verirken kullanmak için bir adres ekle.">
      <AppButton @click="yeni">Adres ekle</AppButton>
    </EmptyState>
    <div v-else class="izgara">
      <AddressCard v-for="a in hesap.adresler" :key="a.id" :adres="a" @duzenle="duzenle(a.id)" @sil="sil(a.id)" />
    </div>
  </div>
</template>

<style scoped>
.ust { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.izgara { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; }
</style>
