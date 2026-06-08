import { useEffect } from "react";
import { useUIStore } from "../store/ui";

interface ActionObserverProps {
  success?: boolean;
  message?: string;
  error?: unknown;
}

export function ActionObserver({ success, message, error }: ActionObserverProps) {
  const { setAlert } = useUIStore();

  useEffect(() => {
    if (success !== undefined) {
      if (success) {
        setAlert("success", message || "Action executed successfully");
      } else {
        const errMessage = message || (error instanceof Error ? error.message : "Action failed");
        setAlert("error", errMessage);
      }
    }
  }, [success, message, error, setAlert]);

  return null;
}
