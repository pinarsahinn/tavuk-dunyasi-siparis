// =========================================================
// VERİ DEPOSU (kullanıcıya özel veri)
// ---------------------------------------------------------
// Store'lar Firestore'u doğrudan çağırmaz, bu fonksiyonları
// kullanır. Böylece:
//   - Firebase ayarlıysa  → veri Cloud Firestore'a yazılır
//   - ayarlı değilse      → veri localStorage'a yazılır (demo)
//
// Firestore koleksiyonları (bkz. firestore.rules):
//   users/{uid}       profil
//   carts/{uid}       sepet         { items: CartItem[] }
//   favorites/{uid}   favoriler     { productIds: number[] }
//   addresses/{id}    adresler      { userId, ... }
//   orders/{id}       siparişler    { userId, ... }
//   reviews/{id}      yorumlar      { userId, productId, ... }
// =========================================================
import {
  doc, getDoc, setDoc, collection, query, where, getDocs, addDoc, updateDoc, deleteDoc
} from "firebase/firestore";

export type Koleksiyon = "users" | "carts" | "favorites" | "addresses" | "orders" | "reviews";

// ---------- localStorage yardımcıları (demo modu) ----------
type Kayitlar = Record<string, Record<string, unknown>>;

function yerelOku(k: Koleksiyon): Kayitlar {
  if (!import.meta.client) return {};
  try {
    return JSON.parse(localStorage.getItem("td:" + k) ?? "{}") as Kayitlar;
  } catch {
    return {};
  }
}
function yerelYaz(k: Koleksiyon, veri: Kayitlar): void {
  localStorage.setItem("td:" + k, JSON.stringify(veri));
}
const yeniId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// ---------- Kullanıcı başına tek belge (users, carts, favorites) ----------

export async function belgeOku<T>(k: Koleksiyon, id: string): Promise<T | null> {
  const fb = firebaseBaglantisi();
  if (!fb) return (yerelOku(k)[id] as T | undefined) ?? null;
  const snap = await getDoc(doc(fb.db, k, id));
  return snap.exists() ? (snap.data() as T) : null;
}

export async function belgeYaz<T extends object>(k: Koleksiyon, id: string, veri: T): Promise<void> {
  const fb = firebaseBaglantisi();
  if (!fb) {
    const hepsi = yerelOku(k);
    hepsi[id] = { ...veri } as Record<string, unknown>;
    return yerelYaz(k, hepsi);
  }
  await setDoc(doc(fb.db, k, id), veri, { merge: true });
}

// ---------- Çok kayıtlı koleksiyonlar (addresses, orders, reviews) ----------

/** alan == deger olan kayıtları getirir (ör. userId == uid) */
export async function kayitlariListele<T>(k: Koleksiyon, alan: string, deger: string | number): Promise<(T & { id: string })[]> {
  const fb = firebaseBaglantisi();
  if (!fb) {
    return Object.entries(yerelOku(k))
      .filter(([, v]) => v[alan] === deger)
      .map(([id, v]) => ({ ...(v as T), id }));
  }
  const snap = await getDocs(query(collection(fb.db, k), where(alan, "==", deger)));
  return snap.docs.map(d => ({ ...(d.data() as T), id: d.id }));
}

export async function kayitEkle<T extends object>(k: Koleksiyon, veri: T): Promise<string> {
  const fb = firebaseBaglantisi();
  if (!fb) {
    const id = yeniId();
    const hepsi = yerelOku(k);
    hepsi[id] = { ...veri } as Record<string, unknown>;
    yerelYaz(k, hepsi);
    return id;
  }
  const ref = await addDoc(collection(fb.db, k), veri);
  return ref.id;
}

export async function kayitGuncelle<T extends object>(k: Koleksiyon, id: string, veri: Partial<T>): Promise<void> {
  const fb = firebaseBaglantisi();
  if (!fb) {
    const hepsi = yerelOku(k);
    hepsi[id] = { ...(hepsi[id] ?? {}), ...veri };
    return yerelYaz(k, hepsi);
  }
  await updateDoc(doc(fb.db, k, id), veri as Record<string, unknown>);
}

export async function kayitSil(k: Koleksiyon, id: string): Promise<void> {
  const fb = firebaseBaglantisi();
  if (!fb) {
    const hepsi = yerelOku(k);
    delete hepsi[id];
    return yerelYaz(k, hepsi);
  }
  await deleteDoc(doc(fb.db, k, id));
}
