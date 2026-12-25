<!-- SAYFA: Üye girişi (/uye-girisi)  ·  Render: CSR  ·  Layout: auth
     Doğrulamalı form 1/4. Giriş yapmış kullanıcı buraya gelirse "guest" middleware'i hesabına yollar. -->
<script setup lang="ts">
definePageMeta({ layout: "auth", middleware: "guest" });
useSayfaSeo("Giriş Yap", "Tavuk Dünyası hesabına giriş yap.");

const { girisVeYonlendir } = useAuth();
const form = reactive({ email: "", sifre: "", beniHatirla: true });
const { hatalar, dogrula, alanDogrula } = useFormValidation(form, {
  email: [kurallar.zorunlu("E-posta adresini girin."), kurallar.eposta()],
  sifre: [kurallar.zorunlu("Şifreni girin."), kurallar.enAz(6)]
});
const sunucuHatasi = ref("");
const gonderiliyor = ref(false);

async function gonder() {
  sunucuHatasi.value = "";
  if (!dogrula()) return;
  gonderiliyor.value = true;
  sunucuHatasi.value = (await girisVeYonlendir(form.email.trim(), form.sifre)) ?? "";
  gonderiliyor.value = false;
}
</script>

<template>
  <div>
    <h1 class="baslik">Giriş Yap</h1>
    <p class="alt">Hesabın yok mu? <NuxtLink to="/kayit-ol">Üye ol</NuxtLink></p>
    <form novalidate @submit.prevent="gonder">
      <FormField etiket="E-posta" alan-id="giris-eposta" :hata="hatalar.email" zorunlu>
        <AppInput id="giris-eposta" v-model="form.email" type="email" autocomplete="email" placeholder="ornek@eposta.com" :hata="!!hatalar.email" @blur="alanDogrula('email')" />
      </FormField>
      <FormField etiket="Şifre" alan-id="giris-sifre" :hata="hatalar.sifre" zorunlu>
        <AppInput id="giris-sifre" v-model="form.sifre" type="password" autocomplete="current-password" :hata="!!hatalar.sifre" @blur="alanDogrula('sifre')" />
      </FormField>
      <div class="satir">
        <AppCheckbox v-model="form.beniHatirla">Beni hatırla</AppCheckbox>
        <NuxtLink to="/sifremi-unuttum" class="link">Şifremi unuttum</NuxtLink>
      </div>
      <p v-if="sunucuHatasi" class="hata" role="alert">{{ sunucuHatasi }}</p>
      <AppButton type="submit" block size="buyuk" :loading="gonderiliyor">Giriş Yap</AppButton>
    </form>
  </div>
</template>

<style scoped>
.baslik { font-size: 34px; }
.alt { margin: 6px 0 22px; color: var(--yazi-soluk); }
.alt a, .link { color: var(--vurgu); font-weight: 700; }
.satir { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; font-size: 14px; }
.hata { color: var(--kirmizi); background: var(--hata-zemin); border-radius: 10px; padding: 10px 12px; font-size: 14px; }
</style>
