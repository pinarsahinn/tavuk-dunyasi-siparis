<!-- SAYFA: Üye ol (/kayit-ol)  ·  Render: CSR  ·  Layout: auth
     Doğrulamalı form 2/4. -->
<script setup lang="ts">
definePageMeta({ layout: "auth", middleware: "guest" });
useSayfaSeo("Üye Ol", "Tavuk Dünyası online sipariş için ücretsiz üye ol.");

const { kayitVeYonlendir } = useAuth();
const form = reactive({ firstName: "", lastName: "", email: "", phone: "", password: "", password2: "", kvkk: false, etk: false });
const { hatalar, dogrula, alanDogrula } = useFormValidation(form, {
  firstName: [kurallar.zorunlu("Adını girin."), kurallar.sadeceHarf(), kurallar.enAz(2)],
  lastName: [kurallar.zorunlu("Soyadını girin."), kurallar.sadeceHarf(), kurallar.enAz(2)],
  email: [kurallar.zorunlu("E-posta adresini girin."), kurallar.eposta()],
  phone: [kurallar.zorunlu("Telefon numaranı girin."), kurallar.telefon()],
  password: [kurallar.zorunlu("Bir şifre belirle."), kurallar.enAz(6)],
  password2: [kurallar.zorunlu("Şifreni tekrar gir."), kurallar.ayni("password")],
  kvkk: [(d: unknown) => (d === true ? null : "Devam etmek için aydınlatma metnini onaylayın.")]
});
const sunucuHatasi = ref("");
const gonderiliyor = ref(false);

async function gonder() {
  sunucuHatasi.value = "";
  if (!dogrula()) return;
  gonderiliyor.value = true;
  sunucuHatasi.value = (await kayitVeYonlendir({
    firstName: form.firstName.trim(), lastName: form.lastName.trim(), email: form.email.trim(),
    phone: form.phone.trim(), password: form.password
  })) ?? "";
  gonderiliyor.value = false;
}
</script>

<template>
  <div>
    <h1 class="baslik">Üye Ol</h1>
    <p class="alt">Zaten üye misin? <NuxtLink to="/uye-girisi">Giriş yap</NuxtLink></p>
    <form novalidate @submit.prevent="gonder">
      <div class="iki">
        <FormField etiket="Ad" alan-id="kayit-ad" :hata="hatalar.firstName" zorunlu>
          <AppInput id="kayit-ad" v-model="form.firstName" autocomplete="given-name" :hata="!!hatalar.firstName" @blur="alanDogrula('firstName')" />
        </FormField>
        <FormField etiket="Soyad" alan-id="kayit-soyad" :hata="hatalar.lastName" zorunlu>
          <AppInput id="kayit-soyad" v-model="form.lastName" autocomplete="family-name" :hata="!!hatalar.lastName" @blur="alanDogrula('lastName')" />
        </FormField>
      </div>
      <FormField etiket="E-posta" alan-id="kayit-eposta" :hata="hatalar.email" zorunlu>
        <AppInput id="kayit-eposta" v-model="form.email" type="email" autocomplete="email" :hata="!!hatalar.email" @blur="alanDogrula('email')" />
      </FormField>
      <FormField etiket="Cep telefonu" alan-id="kayit-tel" :hata="hatalar.phone" ipucu="05XX XXX XX XX" zorunlu>
        <AppInput id="kayit-tel" v-model="form.phone" type="tel" autocomplete="tel" :hata="!!hatalar.phone" @blur="alanDogrula('phone')" />
      </FormField>
      <FormField etiket="Şifre" alan-id="kayit-sifre" :hata="hatalar.password" ipucu="En az 6 karakter" zorunlu>
        <AppInput id="kayit-sifre" v-model="form.password" type="password" autocomplete="new-password" :hata="!!hatalar.password" @blur="alanDogrula('password')" />
      </FormField>
      <FormField etiket="Şifre (tekrar)" alan-id="kayit-sifre2" :hata="hatalar.password2" zorunlu>
        <AppInput id="kayit-sifre2" v-model="form.password2" type="password" autocomplete="new-password" :hata="!!hatalar.password2" @blur="alanDogrula('password2')" />
      </FormField>
      <div class="onaylar">
        <AppCheckbox v-model="form.kvkk"><NuxtLink to="/gizlilik-politikasi" target="_blank">KVKK aydınlatma metnini</NuxtLink> okudum.</AppCheckbox>
        <p v-if="hatalar.kvkk" class="hata-kucuk">{{ hatalar.kvkk }}</p>
        <AppCheckbox v-model="form.etk">Kampanyalardan haberdar olmak istiyorum (isteğe bağlı).</AppCheckbox>
      </div>
      <p v-if="sunucuHatasi" class="hata" role="alert">{{ sunucuHatasi }}</p>
      <AppButton type="submit" block size="buyuk" :loading="gonderiliyor">Üye Ol</AppButton>
    </form>
  </div>
</template>

<style scoped>
.baslik { font-size: 34px; }
.alt { margin: 6px 0 22px; color: var(--yazi-soluk); }
.alt a, .onaylar a { color: var(--vurgu); font-weight: 700; }
.iki { display: grid; grid-template-columns: 1fr 1fr; gap: 0 14px; }
.onaylar { display: grid; gap: 8px; margin-bottom: 18px; font-size: 14px; }
.hata-kucuk { color: var(--kirmizi); font-size: 13px; margin: 0; }
.hata { color: var(--kirmizi); background: var(--hata-zemin); border-radius: 10px; padding: 10px 12px; font-size: 14px; }
@media (max-width: 640px) { .iki { grid-template-columns: 1fr; } }
</style>
