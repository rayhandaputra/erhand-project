import { useEffect } from "react";
import { useUIStore } from "../store/ui";
import { toast } from "sonner";

export function GlobalFeedback() {
  const alert = useUIStore((state) => state.alert);

  useEffect(() => {
    if (alert.message) {
      if (alert.type === "success") toast.success(alert.message);
      if (alert.type === "error") toast.error(alert.message);
      if (alert.type === "info") toast.info(alert.message);
    }
  }, [alert]);

  return null;
}
