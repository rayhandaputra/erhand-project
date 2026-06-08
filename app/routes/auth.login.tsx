import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Lock, Mail, Github, Chrome } from "lucide-react";
import { BRAND_NAME } from "~/constants/brand";
import { useUIStore } from "~/components/shared/store/ui";
import { auth, googleProvider } from "~/lib/firebase";
import { signInWithPopup } from "firebase/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { setLoading, setAlert } = useUIStore();

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      setAlert("success", "Berhasil masuk via Google.");
      navigate("/dashboard");
    } catch (error) {
      const err = error as Error;
      console.error(err);
      setAlert("error", "Gagal login: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAlert("error", "Login manual dinonaktifkan. Silakan gunakan Google Login.");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row font-sans">
      {/* Left side - Branding/Visual */}
      <div className="hidden md:flex md:w-1/2 bg-foreground p-16 flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-white flex items-center gap-2 font-display">
            <div className="w-8 h-8 bg-primary rounded-lg" />
            {BRAND_NAME}.
          </Link>
        </div>

        <div className="relative z-10">
          <h2 className="text-5xl font-bold text-white tracking-tight leading-tight mb-8 italic">
            ERP paling <br /> hebat untuk <br /> tim modern.
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-foreground bg-accent" />
              ))}
            </div>
            <p className="text-zinc-400 text-sm font-medium">Bergabung dengan 10rb+ bisnis bulan ini</p>
          </div>
        </div>

        {/* Abstract background elements */}
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-blue-500/10 blur-[100px] rounded-full" />
      </div>

      {/* Right side - Login form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-10 text-center md:text-left">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors mb-8 group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Kembali ke Beranda
            </Link>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Selamat Datang Kembali</h1>
            <p className="text-muted-foreground">Masuk untuk mengelola pusat operasi Anda.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Alamat Email</label>
              <div className="relative">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@perusahaan.com"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-muted border border-transparent focus:bg-background focus:border-border focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                  required
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Kata Sandi</label>
                <Link to="#" className="text-xs font-bold text-primary hover:opacity-80">Lupa kata sandi?</Link>
              </div>
              <div className="relative">
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-muted border border-transparent focus:bg-background focus:border-border focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                  required
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-foreground text-background rounded-2xl font-bold hover:opacity-90 transition-all active:scale-[0.98]"
            >
              Masuk ke Dasbor
            </button>
          </form>

          <div className="mt-10">
            <div className="relative flex items-center justify-center mb-8">
              <div className="absolute w-full h-px bg-border" />
              <span className="relative z-10 bg-background px-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">Atau lanjutkan dengan</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={handleGoogleLogin}
                type="button"
                className="flex items-center justify-center gap-3 py-4 border border-border rounded-2xl hover:bg-muted transition-colors"
              >
                <Chrome className="w-5 h-5" />
                <span className="font-bold text-sm">Google</span>
              </button>
              <button className="flex items-center justify-center gap-3 py-4 border border-border rounded-2xl hover:bg-muted transition-colors">
                <Github className="w-5 h-5" />
                <span className="font-bold text-sm">GitHub</span>
              </button>
            </div>
          </div>

          <p className="mt-10 text-center text-sm text-muted-foreground">
            Belum punya akun? <Link to="#" className="font-bold text-foreground hover:underline">Daftar gratis</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
