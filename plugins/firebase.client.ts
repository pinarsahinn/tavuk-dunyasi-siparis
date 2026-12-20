// =========================================================
// FIREBASE EKLENTİSİ (sadece tarayıcıda çalışır: ".client.ts")
// ---------------------------------------------------------
// .env dosyasındaki NUXT_PUBLIC_FIREBASE_... değerleriyle
// Firebase Authentication ve Firestore'u başlatır.
//
// .env yoksa (ör. hoca projeyi anahtarsız çalıştırırsa) site
// "demo modunda" çalışır: kullanıcı verisi tarayıcının
// localStorage'ında tutulur. Bkz. utils/veriDeposu.ts
// =========================================================
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

export default defineNuxtPlugin(() => {
  const c = useRuntimeConfig().public;

  if (!c.firebaseApiKey || !c.firebaseProjectId) {
    console.info("[Firebase] Ayar bulunamadı → demo modu (veriler tarayıcıda saklanır)");
    firebaseBaglantisiniAyarla(null);
    return;
  }

  const app = getApps()[0] ?? initializeApp({
    apiKey: c.firebaseApiKey,
    authDomain: c.firebaseAuthDomain,
    projectId: c.firebaseProjectId,
    storageBucket: c.firebaseStorageBucket,
    messagingSenderId: c.firebaseMessagingSenderId,
    appId: c.firebaseAppId
  });

  firebaseBaglantisiniAyarla({ auth: getAuth(app), db: getFirestore(app) });
});
