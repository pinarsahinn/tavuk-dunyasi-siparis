<!-- SAYFA: Şifremi unuttum (/sifremi-unuttum)  ·  Render: CSR  ·  Layout: auth -->
<script setup lang="ts">
definePageMeta({ layout: "auth", middleware: "guest" });
useSayfaSeo("Şifremi Unuttum", "Şifre sıfırlama bağlantısı al.");

const auth = useAuthStore();
const form = reactive({ email: "" });
const { hatalar, dogrula } = useFormValidation(form, { email: [kurallar.zorunlu("E-posta adresini girin."), kurallar.eposta()] });
const gonderildi = ref(false);
const sunucuHatasi = ref("");
const gonderiliyor = ref(false);

async function gonder() {
  sunucuHatasi.value = "";
  if (!dogrula()) return;
  gonderiliyor.value = true;
  const hata = await auth.sifreSifirla(form.email.trim());
  gonderiliyor.value = false;
  if (hata) sunucuHatasi.value = hata;
  else gonderildi.value = true;
}
</script>

<template>
  <div>
    <h1 class="baslik">Şifremi Unuttum</h1>
    <div v-if="gonderildi" class="tamam" role="status">
      <AppIcon name="onay" :size="28" />
      <p><strong>{{ form.email }}</strong> adresine şifre sıfırlama bağlantısı gönderildi (hesap varsa). Gelen kutunu kontrol et.</p>
      <AppButton to="/uye-girisi" block>Giriş sayfasına dön</AppButton>
    </div>
    <form v-else novalidate @submit.prevent="gonder">
      <p class="alt">Hesabına kayıtlı e-posta adresini yaz, sana şifre sıfırlama bağlantısı gönderelim.</p>
      <FormField etiket="E-posta" alan-id="sifre-eposta" :hata="hatalar.email" zorunlu>
        <AppInput id="sifre-eposta" v-model="form.email" type="email" autocomplete="email" :hata="!!hatalar.email" />
      </FormField>
      <p v-if="sunucuHatasi" class="hata" role="alert">{{ sunucuHatasi }}</p>
      <AppButton type="submit" block size="buyuk" :loading="gonderiliyor">Bağlantı gönder</AppButton>
      <p class="geri"><NuxtLink to="/uye-girisi">← Giriş yap</NuxtLink></p>
    </form>
  </div>
</template>

<style scoped>
.baslik { font-size: 32px; }
.alt { margin: 6px 0 20px; color: var(--yazi-soluk); }
.tamam { display: grid; gap: 12px; justify-items: center; text-align: center; color: var(--yesil); margin-top: 16px; }
.tamam p { color: var(--yazi); margin: 0; }
.hata { color: var(--kirmizi); font-size: 14px; }
.geri { text-align: center; margin-top: 16px; }
.geri a { color: var(--vurgu); font-weight: 700; }
</style>
