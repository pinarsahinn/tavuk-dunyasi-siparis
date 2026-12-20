<!-- SAYFA: Profilim (/hesabim)  ·  Render: CSR -->
<script setup lang="ts">
useSayfaSeo("Profilim", "Hesap bilgilerin");
const auth = useAuthStore();
const toast = useToast();

const form = reactive({ firstName: auth.user?.firstName ?? "", lastName: auth.user?.lastName ?? "", phone: auth.user?.phone ?? "" });
const { hatalar, dogrula, alanDogrula } = useFormValidation(form, {
  firstName: [kurallar.zorunlu("Adını girin."), kurallar.sadeceHarf()],
  lastName: [kurallar.zorunlu("Soyadını girin."), kurallar.sadeceHarf()],
  phone: [kurallar.zorunlu("Telefon girin."), kurallar.telefon()]
});
const kaydediliyor = ref(false);

async function kaydet() {
  if (!dogrula()) return;
  kaydediliyor.value = true;
  try {
    await auth.profilGuncelle({ firstName: form.firstName.trim(), lastName: form.lastName.trim(), phone: form.phone.trim() });
    toast.basarili("Bilgilerin güncellendi.");
  } catch {
    toast.hata("Bilgiler kaydedilemedi.");
  } finally {
    kaydediliyor.value = false;
  }
}
const uyelik = computed(() => (auth.user ? new Date(auth.user.createdAt).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : ""));
</script>

<template>
  <div>
    <h1>Profilim</h1>
    <p class="bilgi">{{ auth.user?.email }} · Üyelik: {{ uyelik }}</p>
    <form class="form" novalidate @submit.prevent="kaydet">
      <div class="iki">
        <FormField etiket="Ad" alan-id="profil-ad" :hata="hatalar.firstName" zorunlu>
          <AppInput id="profil-ad" v-model="form.firstName" :hata="!!hatalar.firstName" @blur="alanDogrula('firstName')" />
        </FormField>
        <FormField etiket="Soyad" alan-id="profil-soyad" :hata="hatalar.lastName" zorunlu>
          <AppInput id="profil-soyad" v-model="form.lastName" :hata="!!hatalar.lastName" @blur="alanDogrula('lastName')" />
        </FormField>
      </div>
      <FormField etiket="Cep telefonu" alan-id="profil-tel" :hata="hatalar.phone" zorunlu>
        <AppInput id="profil-tel" v-model="form.phone" type="tel" :hata="!!hatalar.phone" @blur="alanDogrula('phone')" />
      </FormField>
      <FormField etiket="E-posta" alan-id="profil-eposta" ipucu="E-posta adresi değiştirilemez.">
        <AppInput id="profil-eposta" :model-value="auth.user?.email ?? ''" disabled />
      </FormField>
      <AppButton type="submit" :loading="kaydediliyor">Kaydet</AppButton>
    </form>
  </div>
</template>

<style scoped>
.bilgi { color: var(--yazi-soluk); margin: -8px 0 20px; }
.form { max-width: 560px; }
.iki { display: grid; grid-template-columns: 1fr 1fr; gap: 0 14px; }
@media (max-width: 640px) { .iki { grid-template-columns: 1fr; } }
</style>
