<!-- SAYFA: İletişim (/iletisim)  ·  Render: SSG
     Form doğrulanır ama hiçbir yere gönderilmez (eğitim projesi). -->
<script setup lang="ts">
useSayfaSeo("İletişim", "Bize ulaşın: soru, öneri ve şikayetleriniz için iletişim formu.");
const form = reactive({ ad: "", email: "", konu: "", mesaj: "" });
const { hatalar, dogrula, alanDogrula, temizle } = useFormValidation(form, {
  ad: [kurallar.zorunlu("Adınızı girin."), kurallar.sadeceHarf()],
  email: [kurallar.zorunlu("E-posta girin."), kurallar.eposta()],
  konu: [kurallar.zorunlu("Konu seçin.")],
  mesaj: [kurallar.zorunlu("Mesajınızı yazın."), kurallar.enAz(20)]
});
const KONULAR = ["Sipariş", "Öneri", "Şikayet", "Diğer"].map(k => ({ value: k, label: k }));
const gonderildi = ref(false);
function gonder() {
  if (!dogrula()) return;
  gonderildi.value = true;
  Object.assign(form, { ad: "", email: "", konu: "", mesaj: "" });
  temizle();
}
</script>

<template>
  <StaticPage baslik="İletişim">
    <p>Soru, öneri ve şikayetlerin için formu doldurabilirsin. (Eğitim projesi: mesajlar bir yere gönderilmez.)</p>
    <div v-if="gonderildi" class="tamam" role="status"><AppIcon name="onay" /> Mesajın alındı, teşekkürler!</div>
    <form novalidate class="form" @submit.prevent="gonder">
      <div class="iki">
        <FormField etiket="Ad soyad" alan-id="il-ad" :hata="hatalar.ad" zorunlu>
          <AppInput id="il-ad" v-model="form.ad" :hata="!!hatalar.ad" @blur="alanDogrula('ad')" />
        </FormField>
        <FormField etiket="E-posta" alan-id="il-eposta" :hata="hatalar.email" zorunlu>
          <AppInput id="il-eposta" v-model="form.email" type="email" :hata="!!hatalar.email" @blur="alanDogrula('email')" />
        </FormField>
      </div>
      <FormField etiket="Konu" alan-id="il-konu" :hata="hatalar.konu" zorunlu>
        <AppSelect id="il-konu" v-model="form.konu" :options="KONULAR" placeholder="Konu seçin" :hata="!!hatalar.konu" />
      </FormField>
      <FormField etiket="Mesaj" alan-id="il-mesaj" :hata="hatalar.mesaj" zorunlu>
        <AppTextarea id="il-mesaj" v-model="form.mesaj" :rows="5" :maxlength="1000" :hata="!!hatalar.mesaj" />
      </FormField>
      <AppButton type="submit">Gönder</AppButton>
    </form>
  </StaticPage>
</template>

<style scoped>
.form { margin-top: 18px; }
.iki { display: grid; grid-template-columns: 1fr 1fr; gap: 0 14px; }
.tamam { display: flex; gap: 8px; align-items: center; background: var(--basari-zemin); color: var(--yesil); font-weight: 700; padding: 12px 14px; border-radius: 10px; }
@media (max-width: 640px) { .iki { grid-template-columns: 1fr; } }
</style>
