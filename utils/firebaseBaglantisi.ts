// =========================================================
// FIREBASE BAĞLANTISI (paylaşılan kutu)
// ---------------------------------------------------------
// plugins/firebase.client.ts bağlantıyı kurup buraya koyar,
// store'lar ve veriDeposu.ts buradan okur.
// null → Firebase ayarlı değil (demo modu).
// =========================================================
import type { Auth } from "firebase/auth";
import type { Firestore } from "firebase/firestore";

export interface FirebaseBaglantisi {
  auth: Auth;
  db: Firestore;
}

let baglanti: FirebaseBaglantisi | null = null;

export function firebaseBaglantisiniAyarla(b: FirebaseBaglantisi | null): void {
  baglanti = b;
}

export function firebaseBaglantisi(): FirebaseBaglantisi | null {
  return baglanti;
}

/** Firebase ayarlı değilse true (veriler localStorage'da) */
export function demoModu(): boolean {
  return baglanti === null;
}
