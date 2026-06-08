import { useEffect } from "react";
import { onMessage } from "firebase/messaging";
import { messaging } from "~/lib/firebase";
import { useUIStore } from "../store/ui";

export function NotificationObserver() {
  const { setAlert } = useUIStore();

  useEffect(() => {
    if (!messaging) return;

    const unsubscribe = onMessage(messaging, (payload) => {
      console.log("Message received. ", payload);
      const title = payload.notification?.title || "New Notification";
      const body = payload.notification?.body || "";
      
      setAlert("info", `${title}: ${body}`);
      
      // In a real app, you might show a custom notification toast
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification(title, { body });
      }
    });

    return () => unsubscribe();
  }, [setAlert]);

  return null;
}
