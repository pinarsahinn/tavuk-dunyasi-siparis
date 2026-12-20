<!-- SAYFA: Yorumlarım (/hesabim/yorumlarim)  ·  Render: CSR  ·  Firestore: reviews -->
<script setup lang="ts">
import type { Review } from "~/types";
useSayfaSeo("Yorumlarım", "Yaptığın değerlendirmeler");
const auth = useAuthStore();
const toast = useToast();
const yorumlar = ref<Review[]>([]);
const yukleniyor = ref(true);

onMounted(async () => {
  if (auth.user) {
    const liste = await kayitlariListele<Review>("reviews", "userId", auth.user.uid);
    yorumlar.value = liste.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  yukleniyor.value = false;
});

async function sil(id: string) {
  if (!confirm("Yorum silinsin mi?")) return;
  await kayitSil("reviews", id);
  yorumlar.value = yorumlar.value.filter(y => y.id !== id);
  toast.bilgi("Yorum silindi.");
}
</script>

<template>
  <div>
    <h1>Yorumlarım</h1>
    <AppSpinner v-if="yukleniyor" />
    <EmptyState v-else-if="yorumlar.length === 0" ikon="yildiz" baslik="Henüz yorum yapmadın" aciklama="Denediğin ürünleri puanlayarak diğer müşterilere yardımcı olabilirsin." />
    <ReviewItem v-for="y in yorumlar" v-else :key="y.id" :yorum="y" urun-adi-goster silinebilir @sil="sil(y.id)" />
  </div>
</template>
