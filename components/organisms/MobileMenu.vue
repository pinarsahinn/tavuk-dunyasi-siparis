<!-- ORGANISM: soldan açılan menü (header'daki ☰ butonu). Mobilde giriş/kayıt da buradan yapılır. -->
<script setup lang="ts">
const ui = useUiStore();
const auth = useAuthStore();
const catalog = useCatalogStore();
const { cikis } = useAuth();
const kapat = () => ui.drawerKapat();
</script>

<template>
  <DrawerShell :acik="ui.drawer === 'mobil-menu'" baslik="Menü" taraf="sol" @kapat="kapat">
    <div class="ust">
      <template v-if="auth.girisli">
        <p class="merhaba">Merhaba, <strong>{{ auth.adSoyad || auth.user?.email }}</strong></p>
        <AppButton to="/hesabim" block @click="kapat">Hesabım</AppButton>
      </template>
      <div v-else class="iki">
        <AppButton variant="cizgili" to="/uye-girisi" @click="kapat">Giriş Yap</AppButton>
        <AppButton to="/kayit-ol" @click="kapat">Üye Ol</AppButton>
      </div>
    </div>
    <h3>Kategoriler</h3>
    <ul>
      <li v-for="k in catalog.categories" :key="k.id"><NuxtLink :to="`/kategori/${k.slug}`" @click="kapat">{{ k.name }}</NuxtLink></li>
    </ul>
    <h3>Keşfet</h3>
    <ul>
      <li><NuxtLink to="/kampanyalar" @click="kapat">Kampanyalar</NuxtLink></li>
      <li><NuxtLink to="/subeler" @click="kapat">Şubelerimiz</NuxtLink></li>
      <li><NuxtLink to="/sss" @click="kapat">Yardım</NuxtLink></li>
      <li><NuxtLink to="/iletisim" @click="kapat">İletişim</NuxtLink></li>
    </ul>
    <AppButton v-if="auth.girisli" variant="metin" class="cikis" @click="kapat(); cikis()"><AppIcon name="cikis" /> Çıkış yap</AppButton>
  </DrawerShell>
</template>

<style scoped>
.ust { padding: 16px 0; border-bottom: 1px solid var(--cizgi); }
.merhaba { margin: 0 0 10px; }
.iki { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
h3 { font-size: 17px; margin: 18px 0 6px; }
ul { list-style: none; padding: 0; margin: 0; }
a { display: block; padding: 10px 0; font-weight: 600; border-bottom: 1px solid #f3eff1; }
a:hover { color: var(--bordo); }
.cikis { margin: 20px 0; }
</style>
