import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { auth } from "~/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useProjectStore } from "~/store/useProjectStore";

export function RouteGuard({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      const isAuthPath = location.pathname.startsWith("/auth");
      const isProtectedPath = location.pathname.startsWith("/dashboard") || location.pathname.startsWith("/admin");

      if (user) {
        // Hydrate store when user is available
        useProjectStore.getState().fetchProjects();
      }

      if (!user && isProtectedPath) {
        navigate("/auth/login");
        return;
      }

      if (user && isAuthPath) {
        navigate("/dashboard");
        return;
      }

      setInitializing(false);
    });

    return () => unsubscribeAuth();
  }, [location.pathname, navigate]);

  if (initializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
}
