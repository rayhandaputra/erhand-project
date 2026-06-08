import { Link } from "react-router";
import { motion } from "motion/react";
import { 
  ChevronDown, 
  Image as ImageIcon, 
  Sparkles,
  Filter,
  Twitter,
  Github,
  Linkedin,
  TrendingUp
} from "lucide-react";
import { BRAND_NAME, BRAND_FOOTER } from "~/constants/brand";
import { ThemeToggle } from "~/components/shared/widgets/ThemeToggle";

export default function Index() {
  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-primary/10 selection:text-primary relative">
      {/* Navigation - Moved outside to stay visible during reveal */}
      <nav className="flex items-center justify-between px-10 py-6 bg-background fixed top-0 left-0 w-full z-[100] transition-colors duration-300">
        <div className="flex items-center gap-10">
          <Link to="/" className="text-2xl font-bold tracking-tighter italic text-foreground font-display">{BRAND_NAME}.</Link>
          <div className="hidden lg:flex items-center gap-8 text-[14px] font-bold text-foreground font-body">
            <button className="hover:text-primary transition-colors cursor-pointer">Portofolio</button>
            <button className="hover:text-primary transition-colors cursor-pointer">Keahlian</button>
            <button className="hover:text-primary transition-colors cursor-pointer">Analisis Pasar</button>
            <button className="hover:text-primary transition-colors cursor-pointer">Koneksi</button>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <ThemeToggle />
          <Link to="/auth/login" className="px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-[14px] font-bold hover:opacity-90 transition-all font-body">
            Pusat Operasi
          </Link>
        </div>
      </nav>

      {/* 
        MAIN WRAPPER 
        Added rounded-b-[40px] to create the curve seen in the reference image.
      */}
      <div className="relative z-10 bg-background shadow-[0_50px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_50px_50px_rgba(0,0,0,0.3)] pb-20 rounded-b-[40px] md:rounded-b-[80px]">
        <main className="pt-24">
          {/* Hero Section */}
          <section className="px-10 pt-20 pb-12 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-xl text-left">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mb-8 font-body"
              >
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Disediakan untuk Kolaborasi Strategis
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[64px] leading-[1.05] font-bold tracking-tight mb-8 text-foreground font-display"
              >
                Rayhanda Putra. <br/>
                <span className="italic text-primary font-serif">Fullstack Eng.</span> <span className="text-muted-foreground/30">&</span> Market Enthusiast.
              </motion.h1>
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed font-body">
                Berpengalaman lebih dari 5 tahun dalam membangun ekosistem digital yang tangguh. 
                Menggabungkan presisi kode Fullstack dengan intuisi analisis pasar finansial.
              </p>

              {/* Action Buttons */}
              <div className="flex items-center gap-6 mb-12 font-body">
                <button className="flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                  Lihat Portofolio
                </button>
                <button className="flex items-center gap-2 px-8 py-4 border border-border text-foreground hover:bg-accent rounded-full text-sm font-bold transition-all">
                  Unduh Resume
                </button>
              </div>

              {/* Tech Tags */}
              <div className="flex items-center gap-3 flex-wrap font-body">
                <span className="text-sm font-medium text-muted-foreground mr-2 font-display italic text-lg">Keahlian:</span>
                {["TypeScript", "React & Next.js", "Cloud Architecture", "Algo Trading", "Risk Management"].map(tag => (
                  <button key={tag} className="px-4 py-1.5 border border-border rounded-full text-[12px] font-bold text-foreground hover:border-primary transition-colors italic">
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Hero Image Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="bg-muted rounded-[48px] overflow-hidden aspect-[4/3] shadow-2xl shadow-primary/5 group relative">
                <img 
                  src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=2074" 
                  alt="Tech and Finance Visualization" 
                  className="w-full h-full object-cover mix-blend-multiply opacity-90 dark:mix-blend-overlay dark:opacity-80 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6 bg-background/80 backdrop-blur-md px-6 py-4 rounded-3xl border border-border/50 shadow-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold font-display italic">RP</div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Status Operasional</p>
                      <p className="text-xs font-bold text-foreground font-body">Sinkronisasi Pasar Aktif</p>
                    </div>
                  </div>
                  <TrendingUp className="w-6 h-6 text-green-500 animate-bounce" />
                </div>
              </div>
            </motion.div>
          </section>

          {/* Experience Highlights Section */}
          <section className="px-10 mb-16 max-w-[1440px] mx-auto py-16 border-y border-border/50 grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="space-y-2">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest font-body">Pengalaman</p>
              <h2 className="text-5xl font-bold font-display italic tracking-tighter">5+ Tahun</h2>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest font-body">Proyek Selesai</p>
              <h2 className="text-5xl font-bold font-display italic tracking-tighter">40+</h2>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest font-body">Akurasi Logika</p>
              <h2 className="text-5xl font-bold font-display italic tracking-tighter">99.9%</h2>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest font-body">Pasar Global</p>
              <h2 className="text-5xl font-bold font-display italic tracking-tighter">Verified</h2>
            </div>
          </section>

          {/* Promo Bar */}
          <section className="px-10 mb-16 max-w-[1440px] mx-auto">
            <div className="bg-muted rounded-[32px] p-8 flex items-center justify-center gap-6">
              <div className="flex items-center gap-3 px-6 py-3 bg-background rounded-full border border-border shadow-sm relative cursor-pointer hover:border-primary/50 transition-colors">
                <span className="absolute -top-2 -right-2 bg-primary text-[10px] font-black text-white px-2 py-0.5 rounded-full italic tracking-tighter">BARU</span>
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold tracking-tight text-foreground font-display">Mulai Brief Proyek</span>
              </div>
              <p className="text-[14px] text-muted-foreground font-medium text-center">
                Beritahu kami kebutuhan Anda dan segera terhubung dengan talenta kelas dunia yang siap mengerjakan proyek Anda.
              </p>
            </div>
          </section>

          {/* Content Filters */}
          <section className="px-10 mb-12 max-w-[1440px] mx-auto flex items-center justify-between border-b border-border/50 pb-8">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm font-bold text-foreground hover:bg-muted transition-colors">
                Populer <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            <div className="hidden md:flex items-center gap-8 text-[14px] font-bold text-muted-foreground">
              {["Temukan", "Animasi", "Branding", "Ilustrasi", "Mobile", "Cetak", "Desain Produk", "Tipografi", "Desain Web"].map((item, i) => (
                <button key={item} className={`hover:text-foreground transition-colors ${i === 0 ? "text-foreground" : ""}`}>
                  {item}
                </button>
              ))}
            </div>

            <button className="flex items-center gap-2 px-5 py-2.5 border border-border rounded-full text-sm font-bold text-foreground hover:bg-muted transition-colors">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </section>

          {/* Showcase Grid (Placeholder) */}
          <section className="px-10 pb-20 max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1,2,3,4,5,6,7,8,9,10,11,12].map(i => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[4/3] bg-muted rounded-[12px] overflow-hidden mb-3 relative">
                  <img 
                    src={`https://images.unsplash.com/photo-1541462608141-ad6757b44102?auto=format&fit=crop&q=80&w=800&index=${i}`} 
                    alt="Work" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 dark:opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-white text-xs font-bold tracking-tight font-display">Eksplorasi Konsep {i}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-muted rounded-full overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="Avatar" />
                    </div>
                    <span className="text-[13px] font-bold text-foreground">Desainer {i}</span>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="flex items-center gap-1 text-[11px] font-bold text-muted-foreground">
                      <ImageIcon className="w-3.5 h-3.5" /> {(i * 123) % 50}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] font-bold text-muted-foreground">
                      <Sparkles className="w-3.5 h-3.5" /> {(i * 456) % 1000}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </section>
        </main>
      </div>

      {/* 
        STICKY REVEAL FOOTER 
        Positioned as sticky at the bottom with a height of 100vh.
        The content above it will cover it until you scroll to the end.
      */}
      <footer className="sticky bottom-0 left-0 w-full h-screen bg-foreground text-background z-0 flex flex-col justify-between overflow-hidden">
        {/* Background Subdued Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
          <span className="text-[30vw] font-black italic tracking-tighter border-4 border-muted px-10 rounded-[60px]">EN.</span>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-10 pt-40 pb-20 grid grid-cols-1 md:grid-cols-12 gap-16 overflow-y-auto custom-scrollbar">
          {/* Logo & Intro Section */}
          <div className="md:col-span-5 space-y-8">
            <Link to="/" className="text-4xl font-bold italic tracking-tighter text-background inline-block border-2 border-background px-4 py-0.5 rounded-xl font-display">
              {BRAND_NAME}
            </Link>
            <p className="text-lg text-muted-foreground font-medium leading-relaxed max-w-sm font-body">
              Arsitektur digital yang presisi, dirancang untuk skalabilitas dan integritas fungsional.
            </p>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-4 grayscale opacity-50 font-body">
              {['FULLSTACK', 'FINTECH', 'SECURITY', 'CLOUD', 'ALGO'].map(badge => (
                <div key={badge} className="px-3 py-1 border border-muted rounded-md text-[10px] font-black tracking-widest text-muted-foreground">
                  {badge}
                </div>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-6 pt-4">
              <Link to="#" className="p-3 bg-muted/20 rounded-xl hover:bg-accent transition-colors text-muted-foreground hover:text-background">
                <Github className="w-5 h-5" />
              </Link>
              <Link to="#" className="p-3 bg-muted/20 rounded-xl hover:bg-accent transition-colors text-muted-foreground hover:text-background">
                <Linkedin className="w-5 h-5" />
              </Link>
              <Link to="#" className="p-3 bg-muted/20 rounded-xl hover:bg-accent transition-colors text-muted-foreground hover:text-background">
                <Twitter className="w-5 h-5 fill-current" />
              </Link>
            </div>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-7 grid grid-cols-2 lg:grid-cols-3 gap-12 font-body">
            <div className="space-y-6">
              <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground/50 font-display">Teknologi</h4>
              <ul className="space-y-4 text-[15px] font-bold text-muted-foreground">
                <li><Link to="#" className="hover:text-background transition-colors font-body">Next.js 15</Link></li>
                <li><Link to="#" className="hover:text-background transition-colors font-body">Distributed Systems</Link></li>
                <li><Link to="#" className="hover:text-background transition-colors font-body">Realtime Logic</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground/50 font-display">Eksplorasi</h4>
              <ul className="space-y-4 text-[15px] font-bold text-muted-foreground">
                <li><Link to="#" className="hover:text-background transition-colors font-body">Lab Riset</Link></li>
                <li><Link to="#" className="hover:text-background transition-colors font-body">Dokumentasi</Link></li>
                <li><Link to="#" className="hover:text-background transition-colors font-body">Metodologi</Link></li>
                <li><Link to="#" className="hover:text-background transition-colors font-body">Studi Kasus</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground/50 font-display">Personal</h4>
              <ul className="space-y-4 text-[15px] font-bold text-muted-foreground">
                <li><Link to="#" className="hover:text-background transition-colors font-body">Tentang Rayhanda</Link></li>
                <li><Link to="#" className="hover:text-background transition-colors font-body">Visi 2026</Link></li>
                <li><Link to="#" className="hover:text-background transition-colors font-body">Filosofi Kode</Link></li>
                <li><Link to="#" className="hover:text-background transition-colors font-body">Kontak Langsung</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative z-10 border-t border-border px-10 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs font-bold text-muted-foreground font-body">
            {BRAND_FOOTER}
          </p>
          <div className="flex items-center gap-3 px-4 py-2 bg-muted/50 rounded-full border border-border">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">Semua sistem beroperasi normal</span>
          </div>
        </div>
      </footer>
    </div>

  );
}
