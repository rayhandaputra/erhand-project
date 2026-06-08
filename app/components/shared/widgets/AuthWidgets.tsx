import { auth, googleProvider } from "~/lib/firebase";
import { signInWithPopup, signOut } from "firebase/auth";
import { Button } from "../components/Button";
import { LogOut } from "lucide-react";
import { useUIStore } from "../store/ui";

export function GoogleLoginButton() {
  const { setLoading, setAlert } = useUIStore();

  const handleLogin = async () => {
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      setAlert("success", "Welcome back!");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to login with Google";
      setAlert("error", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button onClick={handleLogin} className="gap-2">
      <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5 bg-white rounded-sm p-0.5" />
      Sign in with Google
    </Button>
  );
}

export function LogoutButton() {
  const { setAlert } = useUIStore();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setAlert("info", "Logged out successfully");
    } catch (error: unknown) {
      console.error(error);
      setAlert("error", "Failed to logout");
    }
  };

  return (
    <Button variant="ghost" onClick={handleLogout} className="gap-2 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10">
      <LogOut className="w-4 h-4" />
      Logout
    </Button>
  );
}
