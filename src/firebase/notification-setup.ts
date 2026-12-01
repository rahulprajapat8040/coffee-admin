import { getToken } from "firebase/messaging";
import { getFirebaseMessaging } from "./firebase";
import { authApi } from "@/features/auth/api/auth.api";

export const initializeNotifications = async () => {
  if (!("Notification" in window)) return;

  if (Notification.permission === "denied") return;
  

  try {
    let permission: NotificationPermission = Notification.permission;

    if (permission === "default") {
      permission = await Notification.requestPermission();
    }
    if (permission !== "granted") return;

    const registration = await navigator.serviceWorker.register(
      "/firebase-messaging-sw.js",
    );

    const messaging = await getFirebaseMessaging();
    if (!messaging) return;

    const token = await getToken(messaging, {
      vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
      serviceWorkerRegistration: registration,
    });

    if (!token) return;

    console.log("Token issss", token);

    await authApi.saveDeviceToken(token);
  } catch (error) {
    console.error("FCM setup error:", error);
  }
};
