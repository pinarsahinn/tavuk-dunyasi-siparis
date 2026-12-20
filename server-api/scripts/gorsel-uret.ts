// =========================================================
// YER TUTUCU GÖRSEL ÜRETİCİ
// ---------------------------------------------------------
// Gerçek sitenin fotoğraflarını KOPYALAMAMAK için (telif kuralı)
// bütün ürün, kategori, banner ve marka görselleri burada basit
// SVG çizimler olarak üretilir → public/img/ klasörüne yazılır.
// Çalıştırma:  npx tsx server-api/scripts/gorsel-uret.ts
// =========================================================
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import type { Category, Brand, Banner, Campaign } from "../../types";

const KOK = new URL("../../public/img/", import.meta.url);
const yaz = (yol: string, svg: string) => {
  const hedef = new URL(yol, KOK);
  mkdirSync(new URL(".", hedef), { recursive: true });
  writeFileSync(hedef, svg.trim() + "\n");
};
const oku = <T>(ad: string): T =>
  JSON.parse(readFileSync(new URL(`../data/${ad}.json`, import.meta.url), "utf-8")) as T;

// Her kategoriye bir renk ve tabağın üstündeki yiyeceği çizen basit şekiller
const CIZIM: Record<string, { renk: string; yiyecek: string }> = {
  menuler: { renk: "#96004B", yiyecek: `<ellipse cx="170" cy="150" rx="55" ry="34" fill="#C8741E"/><rect x="225" y="120" width="42" height="64" rx="8" fill="#1E5AA8"/><g fill="#F2C14E"><rect x="120" y="170" width="10" height="40" rx="3"/><rect x="134" y="166" width="10" height="44" rx="3"/><rect x="148" y="172" width="10" height="38" rx="3"/></g>` },
  tavuklar: { renk: "#C8741E", yiyecek: `<ellipse cx="200" cy="150" rx="70" ry="38" fill="#C8741E"/><path d="M150 140 q50 -25 100 0" stroke="#8A4A10" stroke-width="6" fill="none"/><path d="M150 160 q50 -25 100 0" stroke="#8A4A10" stroke-width="6" fill="none"/><ellipse cx="200" cy="200" rx="60" ry="14" fill="#F5F0E1"/>` },
  kofteler: { renk: "#7A3B1E", yiyecek: `<g fill="#7A3B1E"><ellipse cx="150" cy="150" rx="30" ry="20"/><ellipse cx="205" cy="140" rx="30" ry="20"/><ellipse cx="255" cy="155" rx="30" ry="20"/></g><g fill="#3E8E41"><circle cx="175" cy="195" r="9"/><circle cx="230" cy="192" r="9"/></g>` },
  makarnalar: { renk: "#E0A526", yiyecek: `<g stroke="#E8C15A" stroke-width="7" fill="none"><path d="M130 160 q35 -50 70 0 t70 0"/><path d="M135 175 q35 -45 70 0 t65 0"/><path d="M145 145 q30 -40 60 0 t60 0"/></g><circle cx="200" cy="150" r="14" fill="#C0392B"/>` },
  salatalar: { renk: "#3E8E41", yiyecek: `<g fill="#3E8E41"><ellipse cx="160" cy="150" rx="40" ry="18" transform="rotate(-20 160 150)"/><ellipse cx="235" cy="150" rx="40" ry="18" transform="rotate(20 235 150)"/></g><g fill="#C0392B"><circle cx="190" cy="140" r="12"/><circle cx="220" cy="175" r="12"/></g><circle cx="170" cy="180" r="10" fill="#F2C14E"/>` },
  corbalar: { renk: "#C0392B", yiyecek: `<ellipse cx="200" cy="155" rx="85" ry="40" fill="#C0392B"/><ellipse cx="200" cy="150" rx="70" ry="30" fill="#E0573F"/><path d="M175 100 q10 -20 0 -40 M200 100 q10 -20 0 -40 M225 100 q10 -20 0 -40" stroke="#BBB" stroke-width="4" fill="none"/>` },
  baslangiclar: { renk: "#F2A900", yiyecek: `<g fill="#F2C14E"><rect x="150" y="110" width="12" height="80" rx="4"/><rect x="168" y="100" width="12" height="90" rx="4"/><rect x="186" y="108" width="12" height="82" rx="4"/><rect x="204" y="102" width="12" height="88" rx="4"/><rect x="222" y="112" width="12" height="78" rx="4"/></g><rect x="140" y="170" width="105" height="40" rx="8" fill="#C0392B"/>` },
  tatlilar: { renk: "#5B2A1E", yiyecek: `<path d="M150 190 L170 120 L230 120 L250 190 Z" fill="#5B2A1E"/><ellipse cx="200" cy="120" rx="30" ry="10" fill="#7A3B1E"/><circle cx="200" cy="105" r="10" fill="#C0392B"/>` },
  icecekler: { renk: "#1E5AA8", yiyecek: `<rect x="165" y="80" width="70" height="130" rx="12" fill="#1E5AA8"/><rect x="165" y="120" width="70" height="40" fill="#FDFCFD" opacity=".85"/><rect x="195" y="55" width="8" height="40" fill="#C0392B" transform="rotate(15 199 75)"/>` },
  "cocuk-dunyasi": { renk: "#5B2A86", yiyecek: `<g fill="#F2C14E"><rect x="140" y="130" width="36" height="26" rx="10"/><rect x="185" y="125" width="36" height="26" rx="10"/><rect x="230" y="132" width="36" height="26" rx="10"/></g><polygon points="200,165 210,185 232,185 214,198 220,220 200,207 180,220 186,198 168,185 190,185" fill="#5B2A86"/>` }
};

function urunGorseli(slug: string, ikinci: boolean): string {
  const c = CIZIM[slug]!;
  const zemin = ikinci ? "#FFF4E8" : "#F7F1F4";
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="Yer tutucu ürün görseli">
  <rect width="400" height="300" fill="${zemin}"/>
  <ellipse cx="200" cy="170" rx="150" ry="80" fill="#FFFFFF" stroke="#E5DDE1" stroke-width="3"/>
  <ellipse cx="200" cy="165" rx="115" ry="58" fill="#FAF7F8"/>
  ${c.yiyecek}
</svg>`;
}

const kategoriler = oku<Category[]>("categories");
for (const k of kategoriler) {
  yaz(`urunler/${k.slug}.svg`, urunGorseli(k.slug, false));
  yaz(`urunler/${k.slug}-2.svg`, urunGorseli(k.slug, true));
  const c = CIZIM[k.slug]!;
  yaz(`kategoriler/${k.slug}.svg`, `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="${k.name}">
  <rect width="400" height="300" rx="24" fill="${c.renk}" opacity=".12"/>
  <ellipse cx="200" cy="165" rx="130" ry="70" fill="#FFFFFF"/>
  ${c.yiyecek}
</svg>`);
}

for (const b of oku<Banner[]>("banners")) {
  yaz(`bannerlar/banner-${b.id}.svg`, `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 450" role="img" aria-label="${b.title}">
  <rect width="1400" height="450" fill="${b.color}"/>
  <circle cx="1120" cy="225" r="260" fill="#FFFFFF" opacity=".08"/>
  <circle cx="1120" cy="225" r="170" fill="#FFFFFF" opacity=".12"/>
  <ellipse cx="1120" cy="240" rx="150" ry="80" fill="#FFFFFF"/>
  <ellipse cx="1120" cy="232" rx="95" ry="48" fill="#C8741E"/>
  <text x="110" y="200" font-family="Arial, sans-serif" font-weight="700" font-size="88" fill="#FFFFFF">${b.title}</text>
  <text x="114" y="270" font-family="Arial, sans-serif" font-size="38" fill="#FFFFFF" opacity=".9">${b.subtitle}</text>
</svg>`);
}

for (const c of oku<Campaign[]>("campaigns")) {
  yaz(`kampanyalar/kampanya-${c.id}.svg`, `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340" role="img" aria-label="${c.title}">
  <rect width="600" height="340" rx="24" fill="#96004B"/>
  <circle cx="480" cy="170" r="120" fill="#FF3C00"/>
  <text x="480" y="190" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="64" fill="#FFFFFF">%${c.discountPercent}</text>
  <text x="40" y="150" font-family="Arial, sans-serif" font-weight="700" font-size="36" fill="#FFFFFF">${c.title}</text>
  <text x="40" y="195" font-family="Arial, sans-serif" font-size="20" fill="#FFFFFF" opacity=".85">İndirim fırsatı</text>
</svg>`);
}

for (const m of oku<Brand[]>("brands")) {
  const harfler = m.name.split(" ").map(s => s[0]).join("").slice(0, 2).toLocaleUpperCase("tr");
  yaz(`markalar/${m.slug}.svg`, `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${m.name}">
  <circle cx="100" cy="100" r="96" fill="#FDFCFD" stroke="#96004B" stroke-width="6"/>
  <text x="100" y="122" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="64" fill="#96004B">${harfler}</text>
</svg>`);
}

// Kendi çizdiğimiz basit logo (gerçek logo kullanılmıyor)
yaz("logo.svg", `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 60" role="img" aria-label="Tavuk Dünyası Online Sipariş">
  <circle cx="30" cy="30" r="24" fill="#96004B"/>
  <path d="M20 34 q10 -18 20 0 q-10 8 -20 0z" fill="#FDFCFD"/>
  <circle cx="34" cy="24" r="3" fill="#FF3C00"/>
  <text x="64" y="30" font-family="Arial, sans-serif" font-weight="700" font-size="22" fill="#96004B">Tavuk Dünyası</text>
  <text x="64" y="50" font-family="Arial, sans-serif" font-size="13" fill="#FF3C00">online sipariş</text>
</svg>`);

writeFileSync(new URL("../favicon.svg", KOK), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#96004B"/><path d="M14 28 q10 -18 20 0 q-10 8 -20 0z" fill="#FDFCFD"/></svg>\n`);

console.log("Görseller public/img/ altına yazıldı");
