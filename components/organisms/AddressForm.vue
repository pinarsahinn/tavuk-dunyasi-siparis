<!-- ORGANISM: adres ekleme/düzenleme formu (doğrulamalı).
     Adres penceresinde ve ödeme adımında kullanılır. Kaydedince "kaydedildi" olayını yollar. -->
<script setup lang="ts">
import type { Address } from "~/types";

const props = withDefaults(defineProps<{ adres?: Address | null }>(), { adres: null });
const emit = defineEmits<{ kaydedildi: []; vazgec: [] }>();
const hesap = useAccountStore();
const auth = useAuthStore();
const toast = useToast();

const ILLER = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Adana", "Konya", "Kocaeli"].map(i => ({ value: i, label: i }));

const form = reactive({
  title: props.adres?.title ?? "Ev",
  fullName: props.adres?.fullName ?? auth.adSoyad,
  phone: props.adres?.phone ?? auth.user?.phone ?? "",
  city: props.adres?.city ?? "",
  district: props.adres?.district ?? "",
  neighborhood: props.adres?.neighborhood ?? "",
  line: props.adres?.line ?? "",
  isDefault: props.adres?.isDefault ?? false
});
const { hatalar, dogrula, alanDogrula } = useFormValidation(form, {
  title: [kurallar.zorunlu("Adrese bir ad verin (ör. Ev, İş).")],
  fullName: [kurallar.zorunlu("Ad soyad girin."), kurallar.sadeceHarf(), kurallar.enAz(3)],
  phone: [kurallar.zorunlu("Telefon numarası girin."), kurallar.telefon()],
  city: [kurallar.zorunlu("İl seçin.")],
  district: [kurallar.zorunlu("İlçe girin.")],
  neighborhood: [kurallar.zorunlu("Mahalle girin.")],
  line: [kurallar.zorunlu("Açık adres girin."), kurallar.enAz(10)]
});
const kaydediliyor = ref(false);

async function kaydet() {
  if (!dogrula()) return;
  kaydediliyor.value = true;
  try {
    await hesap.adresKaydet({ ...form, id: props.adres?.id });
    toast.basarili(props.adres ? "Adres güncellendi." : "Adres eklendi.");
    emit("kaydedildi");
  } catch {
    toast.hata("Adres kaydedilemedi.");
  } finally {
    kaydediliyor.value = false;
  }
}
</script>

<template>
  <form class="adres-formu" novalidate @submit.prevent="kaydet">
    <div class="iki">
      <FormField etiket="Adres adı" alan-id="adres-adi" :hata="hatalar.title" zorunlu>
        <AppInput id="adres-adi" v-model="form.title" placeholder="Ev, İş..." :hata="!!hatalar.title" @blur="alanDogrula('title')" />
      </FormField>
      <FormField etiket="Ad soyad" alan-id="adres-kisi" :hata="hatalar.fullName" zorunlu>
        <AppInput id="adres-kisi" v-model="form.fullName" autocomplete="name" :hata="!!hatalar.fullName" @blur="alanDogrula('fullName')" />
      </FormField>
      <FormField etiket="Telefon" alan-id="adres-tel" :hata="hatalar.phone" ipucu="05XX XXX XX XX" zorunlu>
        <AppInput id="adres-tel" v-model="form.phone" type="tel" autocomplete="tel" :hata="!!hatalar.phone" @blur="alanDogrula('phone')" />
      </FormField>
      <FormField etiket="İl" alan-id="adres-il" :hata="hatalar.city" zorunlu>
        <AppSelect id="adres-il" v-model="form.city" :options="ILLER" placeholder="İl seçin" :hata="!!hatalar.city" />
      </FormField>
      <FormField etiket="İlçe" alan-id="adres-ilce" :hata="hatalar.district" zorunlu>
        <AppInput id="adres-ilce" v-model="form.district" :hata="!!hatalar.district" @blur="alanDogrula('district')" />
      </FormField>
      <FormField etiket="Mahalle" alan-id="adres-mahalle" :hata="hatalar.neighborhood" zorunlu>
        <AppInput id="adres-mahalle" v-model="form.neighborhood" :hata="!!hatalar.neighborhood" @blur="alanDogrula('neighborhood')" />
      </FormField>
    </div>
    <FormField etiket="Açık adres" alan-id="adres-acik" :hata="hatalar.line" zorunlu>
      <AppTextarea id="adres-acik" v-model="form.line" :rows="3" placeholder="Sokak, bina no, daire no" :hata="!!hatalar.line" />
    </FormField>
    <AppCheckbox v-model="form.isDefault">Varsayılan adresim olsun</AppCheckbox>
    <div class="butonlar">
      <AppButton variant="cizgili" @click="emit('vazgec')">Vazgeç</AppButton>
      <AppButton type="submit" :loading="kaydediliyor">Kaydet</AppButton>
    </div>
  </form>
</template>

<style scoped>
.iki { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16px; }
.butonlar { display: flex; justify-content: flex-end; gap: 10px; margin-top: 18px; }
@media (max-width: 640px) { .iki { grid-template-columns: 1fr; } }
</style>
