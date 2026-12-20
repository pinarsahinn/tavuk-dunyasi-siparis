<!-- ORGANISM: giriş penceresi (favoriye basıp giriş yapmamışsan açılır). -->
<script setup lang="ts">
const ui = useUiStore();
const auth = useAuthStore();
const toast = useToast();

const form = reactive({ email: "", sifre: "" });
const { hatalar, dogrula, alanDogrula, temizle } = useFormValidation(form, {
  email: [kurallar.zorunlu("E-posta adresini girin."), kurallar.eposta()],
  sifre: [kurallar.zorunlu("Şifreni girin.")]
});
const sunucuHatasi = ref("");
const gonderiliyor = ref(false);

async function gonder() {
  sunucuHatasi.value = "";
  if (!dogrula()) return;
  gonderiliyor.value = true;
  const hata = await auth.girisYap(form.email, form.sifre);
  gonderiliyor.value = false;
  if (hata) { sunucuHatasi.value = hata; return; }
  toast.basarili("Giriş yapıldı.");
  kapat();
}
function kapat() {
  ui.modalKapat();
  form.email = ""; form.sifre = ""; sunucuHatasi.value = ""; temizle();
}
</script>

<template>
  <ModalShell :acik="ui.modal === 'giris'" baslik="Giriş Yap" @kapat="kapat">
    <form novalidate @submit.prevent="gonder">
      <FormField etiket="E-posta" alan-id="modal-eposta" :hata="hatalar.email" zorunlu>
        <AppInput id="modal-eposta" v-model="form.email" type="email" autocomplete="email" :hata="!!hatalar.email" @blur="alanDogrula('email')" />
      </FormField>
      <FormField etiket="Şifre" alan-id="modal-sifre" :hata="hatalar.sifre" zorunlu>
        <AppInput id="modal-sifre" v-model="form.sifre" type="password" autocomplete="current-password" :hata="!!hatalar.sifre" />
      </FormField>
      <p v-if="sunucuHatasi" class="hata" role="alert">{{ sunucuHatasi }}</p>
      <AppButton type="submit" block :loading="gonderiliyor">Giriş Yap</AppButton>
    </form>
    <AppDivider>veya</AppDivider>
    <AppButton variant="cizgili" block to="/kayit-ol" @click="kapat">Üye Ol</AppButton>
  </ModalShell>
</template>

<style scoped>
.hata { color: var(--kirmizi); font-size: 14px; margin: 0 0 12px; }
</style>
