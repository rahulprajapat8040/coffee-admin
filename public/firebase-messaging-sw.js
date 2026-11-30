importScripts(
  'https://www.gstatic.com/firebasejs/13.0.0/firebase-app-compat.js',
);

importScripts(
  'https://www.gstatic.com/firebasejs/13.0.0/firebase-messaging-compat.js',
);

firebase.initializeApp({
  apiKey: "AIzaSyBBGmV_0QZCwezGJwNrbkaa5lhLdgLrcrY",
  authDomain: "caffino-cb6d7.firebaseapp.com",
  projectId: "caffino-cb6d7",
  storageBucket: "caffino-cb6d7.firebasestorage.app",
  messagingSenderId: "3475390709",
  appId: "1:3475390709:web:d5527d72f914bae41805bc",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("[FCM] Background message:", payload);

  const title = payload.notification?.title ?? "Roastly";
  const options = {
    body: payload.notification?.body ?? "",
    icon: "/icons/notification-icon.png",
    data: payload.data ?? {},
  };

  self.registration.showNotification(title, options);
});