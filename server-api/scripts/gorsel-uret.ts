// =========================================================
// MARKA LOGOSU ve SİTE LOGOSU ÜRETİCİ
// ---------------------------------------------------------
// Ürün, kategori, banner ve kampanya görselleri artık gerçek
// siteden alınan fotoğraflar (hoca izin verdi, bkz. veri-uret.ts).
// Burada sadece marka logoları ve site logosu basit SVG olarak
// üretilir → public/img/ klasörüne yazılır.
// Çalıştırma:  npx tsx server-api/scripts/gorsel-uret.ts
// =========================================================
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import type { Brand } from "../../types";

const KOK = new URL("../../public/img/", import.meta.url);
const yaz = (yol: string, svg: string) => {
  const hedef = new URL(yol, KOK);
  mkdirSync(new URL(".", hedef), { recursive: true });
  writeFileSync(hedef, svg.trim() + "\n");
};
const oku = <T>(ad: string): T =>
  JSON.parse(readFileSync(new URL(`../data/${ad}.json`, import.meta.url), "utf-8")) as T;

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
