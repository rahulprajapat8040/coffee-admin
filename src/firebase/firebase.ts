import { getMessaging, isSupported } from "firebase/messaging";
import { initializeApp } from "firebase/app";
import { FIREBASE_CONFIG } from "@/lib/utils/constant/firebase.constant";

export const firebaseApp = initializeApp(FIREBASE_CONFIG);

export async function getFirebaseMessaging() {
    const supported = await isSupported();

    if (!supported) {
      return null;
    }

    return getMessaging(firebaseApp);
}

