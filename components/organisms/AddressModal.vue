<!-- ORGANISM: adres ekle/düzenle penceresi. Düzenlenecek adres account store'dan okunur. -->
<script setup lang="ts">
const ui = useUiStore();
const hesap = useAccountStore();
const kapat = () => { ui.modalKapat(); hesap.adresDuzenlenen = null; };
</script>

<template>
  <ModalShell :acik="ui.modal === 'adres'" :baslik="hesap.adresDuzenlenen ? 'Adresi düzenle' : 'Yeni adres ekle'" genis @kapat="kapat">
    <AddressForm v-if="ui.modal === 'adres'" :key="hesap.adresDuzenlenen?.id ?? 'yeni'" :adres="hesap.adresDuzenlenen" @kaydedildi="kapat" @vazgec="kapat" />
  </ModalShell>
</template>
