<!-- SAYFA: Marka / mağaza sayfası (/marka/pepsi)  ·  Render: SSR  ·  Dinamik rota -->
<script setup lang="ts">
const route = useRoute();
const { marka } = useProducts();
const { hataMetni } = useApi();
const { data, pending, error, refresh } = await marka(String(route.params.slug));
if (error.value?.statusCode === 404) throw createError({ statusCode: 404, message: "Marka bulunamadı", fatal: true });

const b = computed(() => data.value?.data.brand);
useSayfaSeo(() => b.value?.name ?? "Marka", () => b.value?.description ?? "", () => b.value?.logo ?? "");
</script>

<template>
  <div class="kapsayici">
    <Breadcrumb :items="[{ ad: 'Markalar' }, { ad: b?.name ?? '' }]" />
    <header v-if="b" class="marka">
      <img :src="b.logo" :alt="`${b.name} logosu`" width="96" height="96">
      <div>
        <h1 class="sayfa-basligi">{{ b.name }}</h1>
        <p>{{ b.description }} · {{ data?.data.products.length }} ürün</p>
      </div>
    </header>
    <ProductGrid :urunler="data?.data.products ?? []" :yukleniyor="pending" :hata="error ? hataMetni(error) : ''" @tekrar="refresh()" />
  </div>
</template>

<style scoped>
.marka { display: flex; align-items: center; gap: 20px; background: var(--kart); border-radius: var(--yaricap); padding: 22px; margin: 16px 0 24px; }
.marka .sayfa-basligi { margin: 0 0 4px; }
.marka p { margin: 0; color: var(--yazi-soluk); }
</style>
