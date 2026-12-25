<!-- ORGANISM: ürün sayfasındaki yorumlar. Yorumlar Firestore'daki "reviews" koleksiyonundan
     okunur; giriş yapan kullanıcı puan verip yorum yazabilir. -->
<script setup lang="ts">
import type { Product, Review } from "~/types";

const props = defineProps<{ urun: Product }>();
const auth = useAuthStore();
const ui = useUiStore();
const toast = useToast();

const yorumlar = ref<Review[]>([]);
const yukleniyor = ref(true);
const form = reactive({ rating: 0, comment: "" });
const { hatalar, dogrula, temizle } = useFormValidation(form, {
  rating: [(d: unknown) => (typeof d === "number" && d >= 1 ? null : "Puan vermek için yıldızlara tıklayın.")],
  comment: [kurallar.zorunlu("Yorumunuzu yazın."), kurallar.enAz(10)]
});
const gonderiliyor = ref(false);

async function yukle() {
  yukleniyor.value = true;
  try {
    const liste = await kayitlariListele<Review>("reviews", "productId", props.urun.id);
    yorumlar.value = liste.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } finally {
    yukleniyor.value = false;
  }
}
onMounted(yukle);

async function gonder() {
  if (!auth.user) { ui.modalAc("giris"); return; }
  if (!dogrula()) return;
  gonderiliyor.value = true;
  try {
    const yorum: Omit<Review, "id"> = {
      productId: props.urun.id, productSlug: props.urun.slug, productName: props.urun.name,
      userId: auth.user.uid, userName: auth.adSoyad || "Misafir",
      rating: form.rating, comment: form.comment.trim(), createdAt: new Date().toISOString()
    };
    const id = await kayitEkle("reviews", yorum);
    yorumlar.value.unshift({ ...yorum, id });
    form.rating = 0; form.comment = ""; temizle();
    toast.basarili("Yorumun eklendi. Teşekkürler!");
  } catch {
    toast.hata("Yorum gönderilemedi.");
  } finally {
    gonderiliyor.value = false;
  }
}
</script>

<template>
  <section class="yorumlar" aria-labelledby="yorum-baslik">
    <h2 id="yorum-baslik">Değerlendirmeler</h2>
    <div class="ozet">
      <span class="buyuk-puan">{{ props.urun.rating.toFixed(1) }}</span>
      <div><AppRating :value="props.urun.rating" :boyut="20" /><p>{{ props.urun.reviewCount + yorumlar.length }} değerlendirme</p></div>
    </div>

    <form class="form" novalidate @submit.prevent="gonder">
      <h3>Sen de değerlendir</h3>
      <AppRating v-model="form.rating" secilebilir :boyut="28" />
      <p v-if="hatalar.rating" class="hata">{{ hatalar.rating }}</p>
      <FormField etiket="Yorumun" alan-id="yorum-metni" :hata="hatalar.comment">
        <AppTextarea id="yorum-metni" v-model="form.comment" :rows="3" :maxlength="500" placeholder="Ürün hakkındaki düşüncelerin..." :hata="!!hatalar.comment" />
      </FormField>
      <AppButton type="submit" :loading="gonderiliyor">{{ auth.girisli ? "Yorumu gönder" : "Yorum için giriş yap" }}</AppButton>
    </form>

    <AppSpinner v-if="yukleniyor" />
    <p v-else-if="yorumlar.length === 0" class="bos">Bu ürün için henüz yazılı yorum yok. İlk yorumu sen yaz!</p>
    <ReviewItem v-for="y in yorumlar" v-else :key="y.id" :yorum="y" />
  </section>
</template>

<style scoped>
.yorumlar { background: var(--kart); border-radius: var(--yaricap); padding: 26px; margin-top: 32px; }
h2 { font-size: 26px; }
.ozet { display: flex; align-items: center; gap: 16px; margin: 14px 0 20px; }
.ozet p { margin: 4px 0 0; color: var(--yazi-soluk); font-size: 13px; }
.buyuk-puan { font-family: var(--font-baslik); font-size: 48px; font-weight: 700; color: var(--vurgu); }
.form { background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 14px; padding: 18px; margin-bottom: 10px; display: grid; gap: 10px; justify-items: start; }
.form :deep(.alan) { width: 100%; margin: 0; }
h3 { font-size: 18px; }
.hata { color: var(--kirmizi); font-size: 13px; margin: 0; }
.bos { color: var(--yazi-soluk); }
</style>
