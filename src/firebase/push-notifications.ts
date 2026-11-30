import { getToken } from "firebase/messaging";
import { getFirebaseMessaging } from "./firebase";
import { FIREBASE_VAPID_KEY } from "@/lib/utils/constant/firebase.constant";

export async function registerPushNotification() {
  if (!("Notification" in window)) {
    throw new Error("Browser notifications are not supported.");
  }

  const permission = await Notification.requestPermission();

  if (permission !== "granted") {
    throw new Error("Notification permission was not granted");
  }

  const registration = await navigator.serviceWorker.register(
    "/firebase-messaging-sw.js",
  );

  const messaging = await getFirebaseMessaging();

  if (!messaging) {
    throw new Error("Firebase Messaging is not supported.");
  }

  const token = await getToken(messaging, {
    vapidKey: FIREBASE_VAPID_KEY,
    serviceWorkerRegistration: registration,
  });

  if (!token) {
    throw new Error("Failed to generate FCM token.");
  }

  return token;
}
