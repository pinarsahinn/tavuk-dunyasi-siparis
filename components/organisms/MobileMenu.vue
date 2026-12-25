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
    <button type="button" class="tema" role="switch" :aria-checked="ui.karanlik" @click="ui.temaDegistir()">
      <AppIcon name="ay" /> <span>Karanlık tema</span> <span class="anahtar" :class="{ acik: ui.karanlik }" />
    </button>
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
a { display: block; padding: 10px 0; font-weight: 600; border-bottom: 1px solid var(--cizgi-acik); }
a:hover { color: var(--vurgu); }
/* Karanlık tema anahtarı */
.tema { width: 100%; display: flex; align-items: center; gap: 10px; padding: 14px 0; border: 0; border-bottom: 1px solid var(--cizgi); background: none; color: var(--yazi); font-weight: 600; }
.anahtar { position: relative; margin-left: auto; width: 44px; height: 24px; border-radius: 24px; background: var(--yazi-soluk); transition: background 0.15s; }
.anahtar::after { content: ""; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; transition: transform 0.15s; }
.anahtar.acik { background: var(--bordo); }
.anahtar.acik::after { transform: translateX(20px); }
.cikis { margin: 20px 0; }
</style>
